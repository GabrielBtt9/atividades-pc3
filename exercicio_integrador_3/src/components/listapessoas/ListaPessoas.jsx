import React, { useEffect, useState } from 'react';
import {
  Card,
  Table,
  Select,
  Input,
  Button,
  Space,
  Popconfirm,
  Row,
  Col,
  message,
} from 'antd';
import {
  EyeOutlined,
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';

import PFDAOLocal from '../../objetos/dao/PFDAOLocal.mjs';
import PJDAOLocal from '../../objetos/dao/PJDAOLocal.mjs';

const pfDAO = new PFDAOLocal();
const pjDAO = new PJDAOLocal();

export default function ListaPessoas() {
  const navigate = useNavigate();
  const [tipo, setTipo] = useState('PF');
  const [filtroNome, setFiltroNome] = useState('');
  const [dados, setDados] = useState([]);

  const carregarDados = (tipoSelecionado) => {
    const dao = tipoSelecionado === 'PF' ? pfDAO : pjDAO;
    setDados(dao.listar());
  };

  useEffect(() => {
    carregarDados(tipo);
  }, [tipo]);

  const handleExcluir = (id) => {
    const dao = tipo === 'PF' ? pfDAO : pjDAO;
    dao.excluir(id);
    message.success('Registro excluído com sucesso!');
    carregarDados(tipo);
  };

  // Filtro dinâmico por nome usando filter()
  const dadosFiltrados = dados.filter((item) =>
    (item.nome || '').toLowerCase().includes(filtroNome.toLowerCase())
  );

  const colunas = [
    {
      title: tipo === 'PF' ? 'Nome' : 'Razão Social',
      dataIndex: 'nome',
      key: 'nome',
    },
    {
      title: tipo === 'PF' ? 'CPF' : 'CNPJ',
      dataIndex: tipo === 'PF' ? 'cpf' : 'cnpj',
      key: 'documento',
    },
    // Desafio Extra: coluna extra dinâmica exibindo o novo atributo de PF / PJ
    {
      title: tipo === 'PF' ? 'Data de Nascimento' : 'Nome Fantasia',
      key: 'atributoExtra',
      render: (_, record) => {
        if (tipo === 'PF') {
          return record.dataNascimento
            ? dayjs(record.dataNascimento).format('DD/MM/YYYY')
            : 'Não informado';
        }
        return record.nomeFantasia || 'Não informado';
      },
    },
    {
      title: 'E-mail',
      dataIndex: 'email',
      key: 'email',
      responsive: ['md'],
    },
    {
      title: 'Ações',
      key: 'acoes',
      render: (_, record) => (
        <Space size="small">
          <Button
            icon={<EyeOutlined />}
            onClick={() => navigate(`/visualizar/${tipo}/${record.id}`)}
            title="Visualizar"
          />
          <Button
            icon={<EditOutlined />}
            onClick={() => navigate(`/editar/${tipo}/${record.id}`)}
            title="Editar"
          />
          <Popconfirm
            title="Excluir registro?"
            description="Esta ação não poderá ser desfeita."
            okText="Sim"
            cancelText="Cancelar"
            onConfirm={() => handleExcluir(record.id)}
          >
            <Button danger icon={<DeleteOutlined />} title="Excluir" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card
      title="Listagem de Pessoas"
      extra={
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate('/cadastrar')}
        >
          Novo Cadastro
        </Button>
      }
    >
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={8} md={6}>
          <Select
            value={tipo}
            onChange={(val) => setTipo(val)}
            style={{ width: '100%' }}
            options={[
              { value: 'PF', label: 'Pessoa Física (PF)' },
              { value: 'PJ', label: 'Pessoa Jurídica (PJ)' },
            ]}
          />
        </Col>
        <Col xs={24} sm={16} md={10}>
          <Input.Search
            placeholder="Filtrar por nome..."
            allowClear
            value={filtroNome}
            onChange={(e) => setFiltroNome(e.target.value)}
          />
        </Col>
      </Row>

      <Table
        rowKey="id"
        columns={colunas}
        dataSource={dadosFiltrados}
        pagination={{ pageSize: 5 }}
        scroll={{ x: 'max-content' }}
      />
    </Card>
  );
}
