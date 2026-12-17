import React, { useState } from 'react';
import { Form, Input, Row, Col, Spin, message } from 'antd';

const MAPA_REGIOES = {
  AC: 'Norte',
  AP: 'Norte',
  AM: 'Norte',
  PA: 'Norte',
  RO: 'Norte',
  RR: 'Norte',
  TO: 'Norte',
  AL: 'Nordeste',
  BA: 'Nordeste',
  CE: 'Nordeste',
  MA: 'Nordeste',
  PB: 'Nordeste',
  PE: 'Nordeste',
  PI: 'Nordeste',
  RN: 'Nordeste',
  SE: 'Nordeste',
  DF: 'Centro-Oeste',
  GO: 'Centro-Oeste',
  MT: 'Centro-Oeste',
  MS: 'Centro-Oeste',
  ES: 'Sudeste',
  MG: 'Sudeste',
  RJ: 'Sudeste',
  SP: 'Sudeste',
  PR: 'Sul',
  RS: 'Sul',
  SC: 'Sul',
};

export default function EnderecoFormEX({ form }) {
  const [buscando, setBuscando] = useState(false);

  const buscarCep = async (valor) => {
    const cepLimpo = (valor || '').replace(/\D/g, '');
    if (cepLimpo.length !== 8) return;

    setBuscando(true);
    try {
      const resp = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const dados = await resp.json();

      if (dados.erro) {
        message.warning('CEP não encontrado no ViaCEP.');
        return;
      }

      const uf = dados.uf?.toUpperCase() || '';
      const regiao = dados.regiao || MAPA_REGIOES[uf] || '';

      form.setFieldsValue({
        endereco: {
          cep: dados.cep,
          logradouro: dados.logradouro,
          bairro: dados.bairro,
          cidade: dados.localidade,
          uf,
          regiao,
        },
      });
      message.success('Endereço preenchido automaticamente!');
    } catch {
      message.error('Erro ao consultar o ViaCEP.');
    } finally {
      setBuscando(false);
    }
  };

  return (
    <Spin spinning={buscando} tip="Consultando ViaCEP...">
      <Row gutter={16}>
        <Col xs={24} sm={8}>
          <Form.Item
            label="CEP"
            name={['endereco', 'cep']}
            rules={[{ required: true, message: 'Informe o CEP' }]}
          >
            <Input
              placeholder="Ex: 72015565"
              maxLength={9}
              onBlur={(e) => buscarCep(e.target.value)}
            />
          </Form.Item>
        </Col>

        <Col xs={24} sm={16}>
          <Form.Item
            label="Logradouro"
            name={['endereco', 'logradouro']}
            rules={[{ required: true, message: 'Informe o logradouro' }]}
          >
            <Input placeholder="Rua, Avenida, Quadra..." />
          </Form.Item>
        </Col>

        <Col xs={24} sm={8}>
          <Form.Item
            label="Bairro"
            name={['endereco', 'bairro']}
            rules={[{ required: true, message: 'Informe o bairro' }]}
          >
            <Input placeholder="Bairro" />
          </Form.Item>
        </Col>

        <Col xs={24} sm={8}>
          <Form.Item
            label="Cidade"
            name={['endereco', 'cidade']}
            rules={[{ required: true, message: 'Informe a cidade' }]}
          >
            <Input placeholder="Cidade" />
          </Form.Item>
        </Col>

        <Col xs={12} sm={4}>
          <Form.Item
            label="UF"
            name={['endereco', 'uf']}
            rules={[{ required: true, message: 'UF' }]}
          >
            <Input maxLength={2} placeholder="DF" />
          </Form.Item>
        </Col>

        <Col xs={12} sm={4}>
          <Form.Item label="Região" name={['endereco', 'regiao']}>
            <Input placeholder="Centro-Oeste" readOnly />
          </Form.Item>
        </Col>
      </Row>
    </Spin>
  );
}
