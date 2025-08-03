import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-black rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <span className="font-bold text-xl">News Station</span>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed">
              Your trusted source for the latest developments in artificial intelligence, machine learning, and emerging
              technologies.
            </p>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold mb-4">Stay Updated</h3>
            <p className="text-gray-600 text-sm mb-4">Get the latest AI news delivered to your inbox.</p>
            <div className="space-y-2">
              <Input placeholder="Enter your email" className="border-gray-300 focus:border-black" />
              <Button className="w-full bg-black hover:bg-gray-800">Subscribe</Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold mb-4">Categories</h3>
            <div className="space-y-2">
              {["Technology", "Research", "Business", "Healthcare", "Ethics", "Startups"].map((category) => (
                <Link
                  key={category}
                  href={`/category/${category.toLowerCase()}`}
                  className="block text-gray-600 hover:text-black transition-colors text-sm"
                >
                  {category}
                </Link>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold mb-4">Company</h3>
            <div className="space-y-2">
              {["About", "Contact", "Careers", "Privacy Policy", "Terms of Service", "RSS Feed"].map((link) => (
                <Link
                  key={link}
                  href={`/${link.toLowerCase().replace(/\s+/g, "-")}`}
                  className="block text-gray-600 hover:text-black transition-colors text-sm"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm">© 2024 AI News Station. All rights reserved.</p>
            <div className="flex items-center space-x-6">
              <Link href="/privacy" className="text-gray-500 hover:text-black text-sm transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="text-gray-500 hover:text-black text-sm transition-colors">
                Terms
              </Link>
              <Link href="/contact" className="text-gray-500 hover:text-black text-sm transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
