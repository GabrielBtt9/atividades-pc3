import React, { useEffect, useState } from 'react';
import {
  Form,
  Input,
  Radio,
  Button,
  Card,
  Divider,
  message,
  Row,
  Col,
  Space,
} from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import dayjs from 'dayjs';

import EnderecoFormEX from './EnderecoFormEX';
import TelefoneListOO from './TelefoneListOO';
import PFForm from './PFForm';
import PJForm from './PJForm';

import PF from '../../objetos/pessoas/PF.mjs';
import PJ from '../../objetos/pessoas/PJ.mjs';
import Endereco from '../../objetos/pessoas/Endereco.mjs';
import Telefone from '../../objetos/pessoas/Telefone.mjs';
import Titulo from '../../objetos/pessoas/Titulo.mjs';
import IE from '../../objetos/pessoas/IE.mjs';

import PFDAOLocal from '../../objetos/dao/PFDAOLocal.mjs';
import PJDAOLocal from '../../objetos/dao/PJDAOLocal.mjs';

const pfDAO = new PFDAOLocal();
const pjDAO = new PJDAOLocal();

export default function PessoaFormOO() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { tipo: tipoParam, id } = useParams();

  const modoEdicao = Boolean(tipoParam && id);
  const [tipo, setTipo] = useState(tipoParam || 'PF');

  useEffect(() => {
    if (modoEdicao) {
      setTipo(tipoParam);
      const dao = tipoParam === 'PF' ? pfDAO : pjDAO;
      const lista = dao.listar();
      const registro = lista.find((item) => item.id === id);

      if (!registro) {
        message.error('Registro não encontrado!');
        navigate('/listar');
        return;
      }

      const valoresFormulario = {
        ...registro,
        // Conversão de datas (string -> dayjs) para o DatePicker
        dataNascimento: registro.dataNascimento
          ? dayjs(registro.dataNascimento)
          : null,
        ie: registro.ie
          ? {
              ...registro.ie,
              dataRegistro: registro.ie.dataRegistro
                ? dayjs(registro.ie.dataRegistro)
                : null,
            }
          : undefined,
      };

      form.setFieldsValue(valoresFormulario);
    } else {
      form.resetFields();
      setTipo('PF');
    }
  }, [modoEdicao, tipoParam, id, form, navigate]);

  const onFinish = (values) => {
    try {
      // 1. Monta o objeto Endereco
      const end = new Endereco();
      end.setCep(values.endereco?.cep);
      end.setLogradouro(values.endereco?.logradouro);
      end.setBairro(values.endereco?.bairro);
      end.setCidade(values.endereco?.cidade);
      end.setUf(values.endereco?.uf);
      end.setRegiao(values.endereco?.regiao);

      // 2. Instancia PF ou PJ
      let pessoa;
      let dao;

      if (tipo === 'PF') {
        pessoa = new PF();
        pessoa.setCPF(values.cpf);
        // Converte dayjs -> string ISO 'YYYY-MM-DD' para salvar no domínio
        pessoa.setDataNascimento(
          values.dataNascimento
            ? values.dataNascimento.format('YYYY-MM-DD')
            : ''
        );

        const titulo = new Titulo();
        titulo.setNumero(values.titulo?.numero);
        titulo.setZona(values.titulo?.zona);
        titulo.setSecao(values.titulo?.secao);
        pessoa.setTitulo(titulo);

        dao = pfDAO;
      } else {
        pessoa = new PJ();
        pessoa.setCNPJ(values.cnpj);
        pessoa.setNomeFantasia(values.nomeFantasia);

        const ie = new IE();
        ie.setNumero(values.ie?.numero);
        ie.setEstado(values.ie?.estado);
        ie.setDataRegistro(
          values.ie?.dataRegistro
            ? values.ie.dataRegistro.format('YYYY-MM-DD')
            : ''
        );
        pessoa.setIE(ie);

        dao = pjDAO;
      }

      // 3. Dados comuns de Pessoa
      pessoa.setNome(values.nome);
      pessoa.setEmail(values.email);
      pessoa.setEndereco(end);

      // 4. Lista de Telefones
      (values.telefones || []).forEach((t) => {
        if (t?.ddd && t?.numero) {
          const tel = new Telefone();
          tel.setDdd(t.ddd);
          tel.setNumero(t.numero);
          pessoa.addTelefone(tel);
        }
      });

      // 5. Persiste via DAO
      if (modoEdicao) {
        dao.atualizar(id, pessoa);
        message.success('Cadastro atualizado com sucesso!');
      } else {
        dao.salvar(pessoa);
        message.success('Cadastro realizado com sucesso!');
      }

      navigate('/listar');
    } catch (erro) {
      message.error(`Erro ao salvar: ${erro.message}`);
    }
  };

  return (
    <Card
      title={
        modoEdicao
          ? `Editar ${tipo === 'PF' ? 'Pessoa Física' : 'Pessoa Jurídica'}`
          : 'Cadastrar Pessoa'
      }
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ telefones: [{}] }}
      >
        <Form.Item label="Tipo de Pessoa">
          <Radio.Group
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            disabled={modoEdicao}
            optionType="button"
            buttonStyle="solid"
          >
            <Radio.Button value="PF">Pessoa Física (PF)</Radio.Button>
            <Radio.Button value="PJ">Pessoa Jurídica (PJ)</Radio.Button>
          </Radio.Group>
        </Form.Item>

        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <Form.Item
              label={tipo === 'PF' ? 'Nome Completo' : 'Razão Social'}
              name="nome"
              rules={[{ required: true, message: 'Informe o nome' }]}
            >
              <Input
                placeholder={tipo === 'PF' ? 'Nome completo' : 'Razão social'}
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={12}>
            <Form.Item
              label="E-mail"
              name="email"
              rules={[
                { required: true, message: 'Informe o e-mail' },
                { type: 'email', message: 'E-mail inválido' },
              ]}
            >
              <Input placeholder="email@exemplo.com" />
            </Form.Item>
          </Col>
        </Row>

        <Divider orientation="left">
          {tipo === 'PF'
            ? 'Dados de Pessoa Física'
            : 'Dados de Pessoa Jurídica'}
        </Divider>
        {tipo === 'PF' ? <PFForm /> : <PJForm />}

        <Divider orientation="left">Endereço</Divider>
        <EnderecoFormEX form={form} />

        <Divider orientation="left">Telefones</Divider>
        <TelefoneListOO />

        <Form.Item style={{ marginTop: 24 }}>
          <Space>
            <Button type="primary" htmlType="submit">
              {modoEdicao ? 'Salvar Alterações' : 'Cadastrar'}
            </Button>
            <Button onClick={() => navigate('/listar')}>Cancelar</Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
}
