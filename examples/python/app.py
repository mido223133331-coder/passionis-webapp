from flask import Flask, send_from_directory, jsonify
import os

app = Flask(__name__, static_folder=os.path.join('..'))

@app.route('/api/health')
def health():
    return jsonify({'status': 'ok', 'service': 'passionis-examples-flask'})

# Serve the site root index.html and assets
@app.route('/', defaults={'path': 'index.html'})
@app.route('/<path:path>')
def serve_site(path):
    site_root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
    return send_from_directory(site_root, path)

if __name__ == '__main__':
    app.run(port=5000, debug=True)
