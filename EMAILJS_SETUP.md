# 📧 Configuração do EmailJS

## Passo a Passo para Configurar o EmailJS

### 1. Criar Conta no EmailJS
1. Acesse: https://www.emailjs.com
2. Crie uma conta gratuita (200 emails/mês grátis)
3. Faça login no dashboard

### 2. Adicionar Serviço de Email
1. No dashboard, vá em **Email Services**
2. Clique em **Add New Service**
3. Escolha seu provedor de email (Gmail, Outlook, etc.)
4. Siga as instruções para conectar sua conta
5. **Anote o Service ID** (ex: `service_abc123`)

### 3. Criar Template de Email
1. Vá em **Email Templates**
2. Clique em **Create New Template**
3. Use este template como base:

```
Assunto: Nova mensagem do site - {{subject}}

De: {{from_name}}
Email: {{from_email}}
Assunto: {{subject}}

Mensagem:
{{message}}

---
Esta mensagem foi enviada através do formulário de contato do site.
```

4. **Anote o Template ID** (ex: `template_xyz789`)

### 4. Obter Public Key
1. Vá em **Account** → **General**
2. Copie a **Public Key** (ex: `abcdefghijklmnop`)

### 5. Configurar no Código
Abra o arquivo `src/components/ContactSection.tsx` e encontre a seção:

```typescript
const EMAILJS_CONFIG = {
  serviceId: 'seu_service_id',        // ← Cole o Service ID aqui
  templateId: 'seu_template_id',      // ← Cole o Template ID aqui
  publicKey: 'sua_public_key',         // ← Cole a Public Key aqui
  recipientEmail: 'vendas@dicarnes.com.br', // ← Seu email de destino
};
```

### 6. Instalar Dependências
Execute no terminal:
```bash
npm install
```

### 7. Testar
1. Execute `npm run dev`
2. Preencha o formulário de contato
3. Verifique se o email chegou na caixa de entrada configurada

## Variáveis Disponíveis no Template

O código envia estas variáveis para o EmailJS:
- `{{from_name}}` - Nome do remetente
- `{{from_email}}` - Email do remetente
- `{{subject}}` - Assunto selecionado
- `{{message}}` - Mensagem digitada
- `{{to_email}}` - Email de destino (configurado no código)

## Troubleshooting

**Erro ao enviar:**
- Verifique se os IDs estão corretos
- Confirme que o serviço de email está ativo
- Verifique o console do navegador para mais detalhes

**Email não chega:**
- Verifique a pasta de spam
- Confirme que o template está usando as variáveis corretas
- Teste com um email diferente
