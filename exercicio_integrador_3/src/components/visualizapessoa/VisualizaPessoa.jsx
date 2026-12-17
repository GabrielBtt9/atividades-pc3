import React from 'react';
import { Card, Descriptions, Button, Space, Empty, Tag } from 'antd';
import { ArrowLeftOutlined, EditOutlined } from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import dayjs from 'dayjs';

import PFDAOLocal from '../../objetos/dao/PFDAOLocal.mjs';
import PJDAOLocal from '../../objetos/dao/PJDAOLocal.mjs';

const pfDAO = new PFDAOLocal();
const pjDAO = new PJDAOLocal();

export default function VisualizaPessoa() {
  const { tipo, id } = useParams();
  const navigate = useNavigate();

  const dao = tipo === 'PF' ? pfDAO : pjDAO;
  const pessoa = dao.listar().find((item) => item.id === id);

  if (!pessoa) {
    return (
      <Card>
        <Empty description="Registro não encontrado." />
        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <Button
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate('/listar')}
          >
            Voltar para a listagem
          </Button>
        </div>
      </Card>
    );
  }

  const end = pessoa.endereco;
  const telefones = pessoa.telefones || [];

  return (
    <Card
      title={`Detalhes - ${
        tipo === 'PF' ? 'Pessoa Física' : 'Pessoa Jurídica'
      }`}
      extra={
        <Space>
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => navigate(`/editar/${tipo}/${pessoa.id}`)}
          >
            Editar
          </Button>
          <Button
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate('/listar')}
          >
            Voltar
          </Button>
        </Space>
      }
    >
      <Descriptions bordered column={{ xs: 1, sm: 2 }} size="middle">
        <Descriptions.Item label={tipo === 'PF' ? 'Nome' : 'Razão Social'}>
          {pessoa.nome}
        </Descriptions.Item>

        <Descriptions.Item label="E-mail">{pessoa.email}</Descriptions.Item>

        {tipo === 'PF' ? (
          <>
            <Descriptions.Item label="CPF">{pessoa.cpf}</Descriptions.Item>
            <Descriptions.Item label="Data de Nascimento">
              {pessoa.dataNascimento
                ? dayjs(pessoa.dataNascimento).format('DD/MM/YYYY')
                : 'Não informado'}
            </Descriptions.Item>
            <Descriptions.Item label="Título Eleitoral" span={2}>
              {pessoa.titulo
                ? `Nº ${pessoa.titulo.numero} | Zona: ${pessoa.titulo.zona} | Seção: ${pessoa.titulo.secao}`
                : 'Não informado'}
            </Descriptions.Item>
          </>
        ) : (
          <>
            <Descriptions.Item label="CNPJ">{pessoa.cnpj}</Descriptions.Item>
            <Descriptions.Item label="Nome Fantasia">
              {pessoa.nomeFantasia || 'Não informado'}
            </Descriptions.Item>
            <Descriptions.Item label="Inscrição Estadual (IE)" span={2}>
              {pessoa.ie
                ? `Nº ${pessoa.ie.numero} | Estado: ${
                    pessoa.ie.estado
                  } | Registro: ${
                    pessoa.ie.dataRegistro
                      ? dayjs(pessoa.ie.dataRegistro).format('DD/MM/YYYY')
                      : 'Não informado'
                  }`
                : 'Não informado'}
            </Descriptions.Item>
          </>
        )}

        <Descriptions.Item label="Endereço" span={2}>
          {end
            ? `${end.logradouro}, ${end.bairro} - ${end.cidade}/${
                end.uf
              } (CEP: ${end.cep}) | Região: ${end.regiao || 'Não informada'}`
            : 'Não informado'}
        </Descriptions.Item>

        <Descriptions.Item label="Telefones" span={2}>
          {telefones.length > 0 ? (
            <Space wrap>
              {telefones.map((tel, index) => (
                <Tag key={index} color="blue">
                  ({tel.ddd}) {tel.numero}
                </Tag>
              ))}
            </Space>
          ) : (
            'Nenhum telefone cadastrado'
          )}
        </Descriptions.Item>
      </Descriptions>
    </Card>
  );
}
