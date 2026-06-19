import React from "react";

const Footer = () => {
  return (
    <footer className="border-t bg-white py-4 shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 text-sm text-gray-500 md:flex-row">
        <p>© {new Date().getFullYear()} ConvoSync. All rights reserved.</p>

        <div className="flex items-center gap-4">
          <span className="cursor-pointer transition hover:text-blue-600">
            Privacy
          </span>

          <span className="cursor-pointer transition hover:text-blue-600">
            Terms
          </span>

          <span className="cursor-pointer transition hover:text-blue-600">
            Contact
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
