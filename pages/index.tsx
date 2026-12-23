import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Menu } from '@headlessui/react';
import classNames from 'classnames';
import prisma from 'lib/prisma';
import { GetStaticProps } from 'next';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { BookHeart } from 'lucide-react';

function Home(props) {
  const router = useRouter();

  return (
    <div className="w-fullflex flex-col gap-2 items-center justify-center h-full">
      <div className="flex-col sm:flex-row bg-gradient-to-r from-fuchsia-500 to-violet-500 flex justify-evenly mx-auto h-full items-center gap-x-4">
        <div className="flex flex-col gap-4">
          <div className="flex gap-2 text-5xl font-bold text-white">
            Bookworm.ai
            <BookHeart size={48} />
          </div>
          <div className="font-medium text-white">Write reviews and discover books with AI</div>
          <Button onClick={() => router.push('/sign-in')} variant="default">
            Get Started
          </Button>
        </div>
        <div className="sm:w-1/2 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
          <div className="flex h-11 items-center gap-3 border-b border-slate-200 bg-slate-50 px-3">
            <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="mx-auto w-3/5 rounded-md border border-slate-200 bg-white px-3 py-1 text-center text-xs text-slate-500">
              bookworm-ai.vercel.app/books
            </div>
          </div>
          <img
            src="/book-club-preview.png"
            className="block h-auto w-full"
            alt="Preview of the Bookworm.ai book list, with sorting, rating filters, book covers, and ratings"
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
