import React from 'react';
import { Form, Input, DatePicker, Row, Col } from 'antd';

export default function PFForm() {
  return (
    <>
      <Row gutter={16}>
        <Col xs={24} sm={12}>
          <Form.Item
            label="CPF"
            name="cpf"
            rules={[{ required: true, message: 'Informe o CPF' }]}
          >
            <Input placeholder="000.000.000-00" />
          </Form.Item>
        </Col>

        {/* Novo atributo obrigatório de PF */}
        <Col xs={24} sm={12}>
          <Form.Item
            label="Data de Nascimento"
            name="dataNascimento"
            rules={[
              { required: true, message: 'Informe a data de nascimento' },
            ]}
          >
            <DatePicker
              style={{ width: '100%' }}
              format="DD/MM/YYYY"
              placeholder="Selecione a data"
            />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col xs={24} sm={12}>
          <Form.Item
            label="Título Eleitoral (Número)"
            name={['titulo', 'numero']}
            rules={[{ required: true, message: 'Informe o número do título' }]}
          >
            <Input placeholder="0000 0000 0000" />
          </Form.Item>
        </Col>

        <Col xs={12} sm={6}>
          <Form.Item
            label="Zona"
            name={['titulo', 'zona']}
            rules={[{ required: true, message: 'Informe a zona' }]}
          >
            <Input placeholder="Ex: 012" />
          </Form.Item>
        </Col>

        <Col xs={12} sm={6}>
          <Form.Item
            label="Seção"
            name={['titulo', 'secao']}
            rules={[{ required: true, message: 'Informe a seção' }]}
          >
            <Input placeholder="Ex: 0045" />
          </Form.Item>
        </Col>
      </Row>
    </>
  );
}
