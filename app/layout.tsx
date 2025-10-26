'use client';

import { ConfigProvider, theme } from 'antd';
import { StyleProvider } from '@ant-design/cssinjs';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en'>
      <body>
        <StyleProvider hashPriority='high'>
          <ConfigProvider
            theme={{
              token: {
                colorPrimary: '#1677ff',
                borderRadius: 8
              },
              algorithm: theme.defaultAlgorithm
            }}
          >
            {children}
          </ConfigProvider>
        </StyleProvider>
      </body>
    </html>
  );
}
