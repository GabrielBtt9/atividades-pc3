import React from 'react';
import { Form, Input, Button, Row, Col } from 'antd';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';

export default function TelefoneListOO() {
  return (
    <Form.List name="telefones">
      {(fields, { add, remove }) => (
        <>
          {fields.map(({ key, name, ...restField }) => (
            <Row key={key} gutter={16} align="middle">
              <Col xs={6} sm={4}>
                <Form.Item
                  {...restField}
                  name={[name, 'ddd']}
                  rules={[{ required: true, message: 'DDD' }]}
                >
                  <Input placeholder="DDD" maxLength={2} />
                </Form.Item>
              </Col>

              <Col xs={14} sm={16}>
                <Form.Item
                  {...restField}
                  name={[name, 'numero']}
                  rules={[{ required: true, message: 'Informe o número' }]}
                >
                  <Input placeholder="99999-9999" />
                </Form.Item>
              </Col>

              <Col xs={4} sm={4} style={{ marginBottom: 24 }}>
                <Button
                  type="text"
                  danger
                  icon={<MinusCircleOutlined />}
                  onClick={() => remove(name)}
                />
              </Col>
            </Row>
          ))}

          <Form.Item>
            <Button
              type="dashed"
              onClick={() => add()}
              block
              icon={<PlusOutlined />}
            >
              Adicionar Telefone
            </Button>
          </Form.Item>
        </>
      )}
    </Form.List>
  );
}
