import Link from "next/link";

export default function Header() {
  return (
    <header className="flex flex-col md:flex-row sticky top-0 z-50">
      {/* Bagian kiri (hitam) dengan logo */}
      <div className="w-full md:w-1/2 bg-gray-900 text-white p-6 md:px-12 flex items-center">
        <div className="font-bold text-xl">MY PORTFOLIO</div>
      </div>
      
      {/* Bagian kanan (hijau) dengan navbar */}
      <div className="w-full md:w-1/2 bg-green-400 p-6 md:px-12 flex justify-center lg:justify-end lg:items-center">
        <nav>
          <ul className="flex space-x-6">
            <li><Link href="/" className="font-medium  text-black hover:text-black hover:font-bold active:text-black">Home</Link></li>
            <li><a href="#projects" className="font-medium text-black hover:text-black hover:font-bold active:text-black">Project</a></li>
            <li><Link href="#contact" className="font-medium  text-black hover:text-black hover:font-bold active:text-black">Contact Me</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}