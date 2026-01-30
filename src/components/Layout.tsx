"use client";

import React, { ReactNode } from "react";
import Link from "next/link";
import { useAuth } from "@/src/lib/authContext";
import { formatInitials } from "@/src/utils/formatters";

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user } = useAuth();

  return (
    <div className='h-screen flex flex-col overflow-hidden'>
      {/* Skip to main content link for keyboard navigation */}
      <a
        href='#main-content'
        className='sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary-600 focus:text-white focus:rounded-md focus:shadow-lg'
      >
        Skip to main content
      </a>

      <header
        className='bg-white shadow-sm border-b border-gray-200 flex-shrink-0'
        role='banner'
      >
        <div className='max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-6'>
          <div className='flex justify-between items-center h-12'>
            <div className='flex items-center'>
              <Link
                href='/'
                className='flex items-center cursor-pointer'
                aria-label='Drug Development Portfolio Dashboard - Home'
              >
                <div
                  className='w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center'
                  aria-hidden='true'
                >
                  <span className='text-white font-bold text-lg'>M</span>
                </div>
                <div className='ml-2'>
                  <h1 className='text-base font-bold text-gray-900'>
                    Drug Development Portfolio
                  </h1>
                  <p className='text-[10px] text-gray-500'>
                    Clinical R&D Dashboard
                  </p>
                </div>
              </Link>
            </div>

            <nav className='flex items-center space-x-4' aria-label='User menu'>
              {user && (
                <div
                  className='flex items-center space-x-2'
                  role='status'
                  aria-label={`Logged in as ${user.name}, ${user.role}`}
                >
                  <div className='text-right'>
                    <p className='text-xs font-medium text-gray-900'>
                      {user.name}
                    </p>
                    <p className='text-[10px] text-gray-500'>{user.role}</p>
                  </div>
                  <div
                    className='w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center'
                    aria-hidden='true'
                  >
                    <span className='text-primary-700 font-semibold text-xs'>
                      {formatInitials(user.name)}
                    </span>
                  </div>
                </div>
              )}
            </nav>
          </div>
        </div>
      </header>

      <main className='flex-1 overflow-hidden' role='main' id='main-content'>
        <div className='max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-6 py-2 h-full'>
          {children}
        </div>
      </main>

      <footer
        className='bg-white border-t border-gray-200 flex-shrink-0'
        role='contentinfo'
      >
        <div className='max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-6 py-1'>
          <p className='text-[9px] text-gray-400 text-center'>
            © 2026 Portfolio Dashboard • Synthetic data
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
