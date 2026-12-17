import React from 'react';
import { Form, Input, DatePicker, Row, Col } from 'antd';

export default function PJForm() {
  return (
    <>
      <Row gutter={16}>
        <Col xs={24} sm={12}>
          <Form.Item
            label="CNPJ"
            name="cnpj"
            rules={[{ required: true, message: 'Informe o CNPJ' }]}
          >
            <Input placeholder="00.000.000/0001-00" />
          </Form.Item>
        </Col>

        {/* Novo atributo obrigatório de PJ */}
        <Col xs={24} sm={12}>
          <Form.Item
            label="Nome Fantasia"
            name="nomeFantasia"
            rules={[{ required: true, message: 'Informe o nome fantasia' }]}
          >
            <Input placeholder="Nome comercial da empresa" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} sm={10}>
          <Form.Item
            label="Inscrição Estadual (IE)"
            name={['ie', 'numero']}
            rules={[{ required: true, message: 'Informe o número da IE' }]}
          >
            <Input placeholder="Número da IE" />
          </Form.Item>
        </Col>

        <Col xs={12} sm={6}>
          <Form.Item
            label="Estado da IE"
            name={['ie', 'estado']}
            rules={[{ required: true, message: 'Informe a UF' }]}
          >
            <Input maxLength={2} placeholder="DF" />
          </Form.Item>
        </Col>

        <Col xs={12} sm={8}>
          <Form.Item
            label="Data de Registro da IE"
            name={['ie', 'dataRegistro']}
            rules={[{ required: true, message: 'Informe a data' }]}
          >
            <DatePicker
              style={{ width: '100%' }}
              format="DD/MM/YYYY"
              placeholder="Selecione a data"
            />
          </Form.Item>
        </Col>
      </Row>
    </>
  );
}
