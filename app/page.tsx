'use client';

import { Button } from 'antd';

export default function Home() {
  return (
    <main className='flex min-h-screen flex-col items-center justify-center bg-gray-50 gap-4'>
      <h1 className='text-3xl font-bold text-blue-600'>🚀 Next.js + Tailwind + Ant Design</h1>
      <Button type='primary'>AntD Primary Button</Button>
      <Button className='font-black'>Default Button</Button>
    </main>
  );
}
