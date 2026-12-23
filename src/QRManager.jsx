
import { useState } from 'react';
import QRCode from 'qrcode';

function QRManager() {
  const [slug, setSlug] = useState('imtishal01');
  const [destination, setDestination] = useState('https://nizimvertex.com');
  const [qrImage, setQrImage] = useState('');
  const [loading, setLoading] = useState(false);

  const redirectUrl = `${window.location.origin}/go/${slug}`;

  const generateQR = async () => {
    if (!slug.trim() || !destination.trim()) {
      alert('Please fill all fields');
      return;
    }

    try {
      setLoading(true);

      const image = await QRCode.toDataURL(redirectUrl, {
        width: 400,
        margin: 2,
        errorCorrectionLevel: 'H',
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });

      setQrImage(image);
    } catch (error) {
      console.error(error);
      alert('QR generation failed');
    } finally {
      setLoading(false);
    }
  };

  const downloadQR = () => {
    const link = document.createElement('a');
    link.href = qrImage;
    link.download = `${slug}-QR.png`;
    link.click();
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6">
      <div className="max-w-3xl mx-auto pt-12">

        <a href="/" className="text-blue-400 hover:text-blue-300">
          ← Back to NizimVertex
        </a>

        <div className="text-center mt-10 mb-10">
          <h1 className="text-4xl font-bold">
            Dynamic QR Manager
          </h1>
          <p className="text-gray-400 mt-3">
            Create and manage your business QR codes.
          </p>
        </div>

        <div className="bg-[#101010] border border-white/10 rounded-2xl p-6 md:p-8">

          <label className="block text-sm mb-2 text-gray-300">
            QR Name / ID
          </label>

          <input
            value={slug}
            onChange={(e) => setSlug(e.target.value.replace(/[^a-zA-Z0-9-]/g, ''))}
            placeholder="imtishal01"
            className="w-full bg-black border border-white/10 rounded-xl p-4 mb-5 outline-none focus:border-blue-500"
          />

          <label className="block text-sm mb-2 text-gray-300">
            Destination Website
          </label>

          <input
            type="url"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="https://example.com"
            className="w-full bg-black border border-white/10 rounded-xl p-4 outline-none focus:border-blue-500"
          />

          <button
            onClick={generateQR}
            disabled={loading}
            className="w-full mt-6 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-xl py-4 font-bold transition"
          >
            {loading ? 'Generating...' : 'Generate QR Code'}
          </button>

          {qrImage && (
            <div className="mt-8 text-center">

              <div className="bg-white rounded-2xl p-5 inline-block">
                <img
                  src={qrImage}
                  alt="Generated QR Code"
                  className="w-64 h-64"
                />
              </div>

              <p className="text-green-400 font-semibold mt-5">
                QR Generated Successfully!
              </p>

              <p className="text-gray-400 text-sm mt-2 break-all">
                QR Address: {redirectUrl}
              </p>

              <button
                onClick={downloadQR}
                className="mt-5 bg-green-600 hover:bg-green-500 px-8 py-3 rounded-xl font-bold"
              >
                Download QR PNG
              </button>

            </div>
          )}

        </div>

        <p className="text-gray-500 text-xs text-center mt-6">
          NizimVertex | Dynamic QR Management System
        </p>

      </div>
    </div>
  );
}

export default QRManager;
