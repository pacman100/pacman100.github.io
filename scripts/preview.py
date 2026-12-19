"""Build a disposable site with the sibling avatar. No network serving outside localhost."""
import argparse
from pathlib import Path
from shutil import copy2, copytree
import subprocess
import sys
import tempfile

site = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--avatar', type=Path, default=site.parent / 'AI-Avatar')
parser.add_argument('--port', type=int, default=8743)
parser.add_argument('--hugo', default='hugo')
parser.add_argument('--output', type=Path)
args = parser.parse_args()
url = f'http://127.0.0.1:{args.port}/'
with tempfile.TemporaryDirectory(prefix='sourab-preview-') as temp:
    source = Path(temp) / 'source'
    output = args.output.resolve() if args.output else Path(temp) / 'public'
    if output.exists():
        parser.error('Choose a new output directory.')
    # Preserve working edits but keep unpublished untracked content out of the preview.
    paths = subprocess.check_output(['git', 'ls-files', '-z', 'content', 'config', 'go.mod', 'go.sum', 'assets'], cwd=site)
    for name in paths.decode().split('\0'):
        if name and (site / name).is_file():
            (source / name).parent.mkdir(parents=True, exist_ok=True)
            copy2(site / name, source / name)
    for page in ['research', 'art']:
        copytree(site / 'content/page' / page, source / 'content/page' / page, dirs_exist_ok=True)
    for name in ['layouts', 'static', 'data']:
        copytree(site / name, source / name)
    subprocess.run([args.hugo, '--baseURL', url, '--destination', str(output), '--minify'], cwd=source, check=True)
    avatar = output / 'AI-Avatar'
    avatar.mkdir()
    for name in ['index.html', 'index.css', 'profile_pic.jpg']:
        copy2(args.avatar / name, avatar)
    for module in args.avatar.glob('*.js'):
        copy2(module, avatar)
    for name in ['media', 'files']:
        copytree(args.avatar / name, avatar / name)
    print(f'Built {output}', flush=True)
    if not args.output:
        subprocess.run([sys.executable, '-m', 'http.server', str(args.port), '--bind', '127.0.0.1'], cwd=output, check=True)
