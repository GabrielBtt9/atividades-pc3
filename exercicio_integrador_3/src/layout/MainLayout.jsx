import React, { useState } from 'react';
import { Layout, Menu, Button, Drawer, Grid } from 'antd';
import {
  MenuOutlined,
  UserAddOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import { Link, Outlet, useLocation } from 'react-router-dom';

const { Header, Content, Footer } = Layout;
const { useBreakpoint } = Grid;

export default function MainLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const screens = useBreakpoint();

  const isMobile = !screens.md;

  // Destaca o item do menu conforme a rota atual
  const selectedKey = location.pathname.startsWith('/listar')
    ? '/listar'
    : '/cadastrar';

  const menuItems = [
    {
      key: '/cadastrar',
      icon: <UserAddOutlined />,
      label: <Link to="/cadastrar">Cadastrar</Link>,
    },
    {
      key: '/listar',
      icon: <UnorderedListOutlined />,
      label: <Link to="/listar">Listar</Link>,
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
        }}
      >
        <div
          style={{
            color: '#fff',
            fontWeight: 700,
            fontSize: '18px',
            whiteSpace: 'nowrap',
          }}
        >
          CRUD PF & PJ
        </div>

        {isMobile ? (
          <Button
            type="text"
            icon={<MenuOutlined style={{ color: '#fff', fontSize: 20 }} />}
            onClick={() => setDrawerOpen(true)}
          />
        ) : (
          <Menu
            theme="dark"
            mode="horizontal"
            selectedKeys={[selectedKey]}
            items={menuItems}
            style={{ minWidth: 260, justifyContent: 'flex-end' }}
          />
        )}
      </Header>

      <Drawer
        title="Navegação"
        placement="left"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
      >
        <Menu
          mode="vertical"
          selectedKeys={[selectedKey]}
          items={menuItems}
          onClick={() => setDrawerOpen(false)}
        />
      </Drawer>

      <Content
        style={{
          padding: isMobile ? '16px' : '24px 48px',
          maxWidth: 1100,
          width: '100%',
          margin: '0 auto',
        }}
      >
        <Outlet />
      </Content>

      <Footer style={{ textAlign: 'center' }}>
        Exercício Integrador 03 – ReactJS, Ant Design &amp; POO
      </Footer>
    </Layout>
  );
}
