"""Capture cited PDF pages and web documentation as static WebP previews; run from the project root."""
import argparse
import concurrent.futures
import hashlib
import json
from pathlib import Path
import re
import subprocess
import tempfile
from urllib.parse import unquote, urlsplit
import zipfile

import requests
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'public/images/documentation'
MANIFEST = ROOT / 'data/documentationPreviews.generated.json'
CACHE = Path(tempfile.gettempdir()) / 'usbcme-documentation-cache'
OUTPUT.mkdir(parents=True, exist_ok=True)
CACHE.mkdir(parents=True, exist_ok=True)

BLOCKED_MARKERS = (
    'attention required! | cloudflare',
    'just a moment...',
    'verify you are human',
    'access denied',
    '403 forbidden',
    'enable javascript and cookies to continue',
)

def digest(text):
    return hashlib.sha256(text.encode()).hexdigest()[:20]

def render_pdf_page(pdf, page, out_png):
    stem = out_png.with_suffix('')
    result = subprocess.run(
        ['pdftoppm', '-f', str(page), '-l', str(page), '-scale-to', '1500', '-singlefile', '-png', str(pdf), str(stem)],
        capture_output=True,
        timeout=25,
    )
    return result.returncode == 0 and out_png.exists()

def capture_local_specs():
    """Render official local PDF sections for core USB specifications."""
    found = {}
    bc_url = 'https://usb.org/document-library/battery-charging-v12-spec-and-adopters-agreement'
    bc_pdf = ROOT / '.USBResearch/Power Delivery/BC1.2 plus errata 2012-3-15.pdf'
    if bc_pdf.exists():
        png = CACHE / 'local-bc12.png'
        if render_pdf_page(bc_pdf, 56, png):
            filename = digest(bc_url) + '.webp'
            with Image.open(png) as image:
                image.save(OUTPUT / filename, 'WEBP', quality=88)
            png.unlink(missing_ok=True)
            found[bc_url] = '/images/documentation/' + filename

    pd32_url = 'https://usb.org/document-library/usb-power-delivery#avs'
    pd32_pdf = ROOT / '.USBResearch/Power Delivery/USB_PD_R3.2_V1.2/USB_PD_R3.2_V1.2_2026_01_31.pdf'
    if pd32_pdf.exists():
        png = CACHE / 'local-pd32.png'
        if render_pdf_page(pd32_pdf, 53, png):
            filename = digest(pd32_url) + '.webp'
            with Image.open(png) as image:
                image.save(OUTPUT / filename, 'WEBP', quality=88)
            png.unlink(missing_ok=True)
            found[pd32_url] = '/images/documentation/' + filename

    usb32_url = 'https://usb.org/usb-32-0'
    archive = ROOT / '.USBResearch/ZipFiles/usb_32_202206_0.zip'
    if archive.exists():
        with zipfile.ZipFile(archive) as z:
            entries = [n for n in z.namelist() if n.endswith('USB 3.2 Revision 1.1.pdf')]
            if entries:
                pdf32 = CACHE / 'local-usb32.pdf'
                pdf32.write_bytes(z.read(entries[0]))
                p48, p50 = CACHE / 'local-u32-48.png', CACHE / 'local-u32-50.png'
                if render_pdf_page(pdf32, 48, p48) and render_pdf_page(pdf32, 50, p50):
                    with Image.open(p48) as im1, Image.open(p50) as im2:
                        w, h = im1.size
                        c1 = im1.crop((0, int(h * 0.72), w, int(h * 0.90)))
                        w2, h2 = im2.size
                        c2 = im2.crop((0, int(h2 * 0.08), w2, int(h2 * 0.42)))
                        pad = 24
                        combined = Image.new('RGB', (max(c1.width, c2.width), c1.height + c2.height + pad * 2), (255, 255, 255))
                        combined.paste(c1, (0, pad))
                        combined.paste(c2, (0, c1.height + pad * 2))
                        filename = digest(usb32_url) + '.webp'
                        combined.save(OUTPUT / filename, 'WEBP', quality=88)
                        found[usb32_url] = '/images/documentation/' + filename
                p48.unlink(missing_ok=True)
                p50.unlink(missing_ok=True)
    return found

def local_pdf(url):
    names = {
        'USB-Type_2D00_C-Spec-R2.4-_2D00_-October-2024.pdf': 'USB Type-C Spec R2.4 - October 2024.pdf',
    }
    name = unquote(urlsplit(url).path.rsplit('/', 1)[-1])
    name = names.get(name, name)
    for path in (ROOT / '.USBResearch').rglob('*.pdf'):
        if path.name.casefold() == name.casefold():
            return path
    if 'R2.4' in name:
        archive = ROOT / '.USBResearch/ZipFiles/USB Type-C 2.4 Release 202410.zip'
        if archive.exists():
            with zipfile.ZipFile(archive) as z:
                for entry in z.namelist():
                    if entry.endswith('.pdf') and 'Spec R2.4' in entry and 'ECN' not in entry:
                        target = CACHE / (digest(url) + '.pdf')
                        target.write_bytes(z.read(entry))
                        return target
    return None

def capture_pdf_group(group, manifest):
    base, citations = group
    found = {}
    try:
        pdf = local_pdf(base) or CACHE / (digest(base) + '.pdf')
        if not pdf.exists():
            with requests.get(base, timeout=(8, 25), headers={'User-Agent': 'Mozilla/5.0'}, stream=True) as response:
                response.raise_for_status()
                content = response.content
                if not content.lstrip().startswith(b'%PDF'):
                    raise ValueError('response was not a PDF')
                pdf.write_bytes(content)
        for url in citations:
            if url in manifest and (ROOT / 'public' / manifest[url].lstrip('/')).exists():
                found[url] = manifest[url]
                continue
            page = int(url.rsplit('=', 1)[1])
            png = CACHE / (digest(url) + '.png')
            if not render_pdf_page(pdf, page, png):
                print('Unavailable page:', url, flush=True)
                continue
            filename = digest(url) + '.webp'
            with Image.open(png) as image:
                image.save(OUTPUT / filename, 'WEBP', quality=88)
            png.unlink(missing_ok=True)
            found[url] = '/images/documentation/' + filename
        print(f'{len(found)}/{len(citations)} {base}', flush=True)
    except Exception as error:
        print(f'Unavailable: {base}: {error}', flush=True)
    return found

def capture_web(url, manifest):
    if url in manifest and (ROOT / 'public' / manifest[url].lstrip('/')).exists():
        return {url: manifest[url]}
    headers = {'User-Agent': 'usbcme-web-doc-preview/1.0 (https://github.com/ptmakes/usbcme)' if 'wikipedia.org' in url else 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36'}
    try:
        resp = requests.get(url.split('#')[0], timeout=(8, 18), headers=headers, allow_redirects=True)
        if resp.status_code != 200:
            print(f'Skip HTTP {resp.status_code}: {url}', flush=True)
            return {}
        ct = resp.headers.get('content-type', '').lower()
        if 'text/html' not in ct and 'text/plain' not in ct:
            print(f'Skip content-type {ct}: {url}', flush=True)
            return {}
        low = resp.text[:8000].lower()
        if any(marker in low for marker in BLOCKED_MARKERS):
            print(f'Skip gated page: {url}', flush=True)
            return {}
    except Exception as error:
        print(f'Skip unreachable ({type(error).__name__}): {url}', flush=True)
        return {}

    png = CACHE / (digest(url) + '.png')
    try:
        cmd = [
            'chromium',
            '--headless=new',
            '--disable-gpu',
            '--hide-scrollbars',
            '--disable-dev-shm-usage',
            '--virtual-time-budget=12000',
            '--window-size=1280,1400',
            f'--screenshot={png}',
            url,
        ]
        result = subprocess.run(cmd, capture_output=True, timeout=40)
        if result.returncode != 0 or not png.exists():
            print(f'Chromium failed ({result.returncode}): {url}', flush=True)
            return {}
        filename = digest(url) + '.webp'
        with Image.open(png) as image:
            image.save(OUTPUT / filename, 'WEBP', quality=84)
        png.unlink(missing_ok=True)
        print(f'Captured web: {url}', flush=True)
        return {url: '/images/documentation/' + filename}
    except Exception as error:
        png.unlink(missing_ok=True)
        print(f'Chromium error ({error}): {url}', flush=True)
        return {}

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--web-only', action='store_true')
    parser.add_argument('--local-only', action='store_true')
    args = parser.parse_args()

    urls = json.loads(subprocess.check_output(['node', 'scripts/collect-documentation-urls.mjs'], cwd=ROOT))
    manifest = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}

    if not args.web_only:
        manifest.update(capture_local_specs())
        MANIFEST.write_text(json.dumps(manifest, indent=2, sort_keys=True) + '\n')
        if args.local_only:
            print(f'{len(manifest)} captured previews of {len(urls)} cited URLs')
            return

        groups = {}
        for url in urls:
            if re.search(r'#page=\d+$', url):
                groups.setdefault(url.split('#')[0], []).append(url)
        with concurrent.futures.ThreadPoolExecutor(max_workers=8) as executor:
            for result in executor.map(lambda g: capture_pdf_group(g, manifest), groups.items()):
                manifest.update(result)
                MANIFEST.write_text(json.dumps(manifest, indent=2, sort_keys=True) + '\n')

    web_urls = [u for u in urls if not re.search(r'#page=\d+$', u) and u not in manifest]
    print(f'Capturing {len(web_urls)} missing web URLs...', flush=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as executor:
        for result in executor.map(lambda u: capture_web(u, manifest), web_urls):
            if result:
                manifest.update(result)
                MANIFEST.write_text(json.dumps(manifest, indent=2, sort_keys=True) + '\n')

    print(f'{len(manifest)} captured previews of {len(urls)} cited URLs')

if __name__ == '__main__':
    main()
