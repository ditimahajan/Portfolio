export default function Footer() {
    return (
        <footer className="py-8 text-center text-gray-500 text-sm border-t border-gray-900 bg-black">
            <p>
                Designed and Developed by <span className="text-primary font-medium">Aditi Mahajan</span>
            </p>
            <p className="mt-2 text-xs">
                © {new Date().getFullYear()} All rights reserved.
            </p>
        </footer>
    );
}
