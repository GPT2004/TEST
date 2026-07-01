// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="px-6 py-10 border-t surface-border">
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm mb-8">
        <div>
          <h4 className="font-semibold mb-3">About</h4>
          <a href="#" className="block text-gray-500 mb-1">About ProWatch</a>
          <a href="#" className="block text-gray-500 mb-1">Blog</a>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Support</h4>
          <a href="#" className="block text-gray-500 mb-1">Help Center</a>
          <a href="#" className="block text-gray-500 mb-1">Contact Us</a>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Legal</h4>
          <a href="#" className="block text-gray-500 mb-1">Privacy Policy</a>
          <a href="#" className="block text-gray-500 mb-1">Terms of Service</a>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Connect</h4>
          <a href="#" className="block text-gray-500 mb-1">Twitter</a>
          <a href="#" className="block text-gray-500 mb-1">Instagram</a>
        </div>
      </div>
      <p className="text-center text-xs text-gray-500">© 2026 ProWatch. All rights reserved.</p>
    </footer>
  );
}
