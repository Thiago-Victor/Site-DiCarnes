# 📧 Configuração do EmailJS - Passo a Passo Detalhado

## ✅ O que você já fez:
- ✓ Criou conta no EmailJS
- ✓ Configurou o serviço de email (Service ID: `service_qi45nud`)
- ✓ Está configurando o template

---

## 🔧 PASSO 1: Preencher o "To Email" no Template

**Na tela atual do EmailJS (onde você está agora):**

1. **Encontre o campo "To Email"** (no lado direito da tela)
2. **Digite o email que receberá as mensagens**, por exemplo:
   ```
   vendas@dicarnes.com.br
   ```
3. **Clique em "Save"** (ou "Salvar") no topo da página

⚠️ **IMPORTANTE:** Este campo está marcado com asterisco (*), então é obrigatório preencher!

---

## 🔍 PASSO 2: Encontrar o Template ID

1. **No menu lateral esquerdo**, clique em **"Email Templates"**
2. Você verá uma lista com seus templates
3. **Clique no template** que você está configurando
4. O **Template ID** aparece de uma destas formas:
   - No topo da página (ex: `template_abc123xyz`)
   - Na URL do navegador (procure por `template_...`)
   - Em um card/box destacado

**Exemplo de como pode aparecer:**
```
Template ID: template_abc123xyz
```

5. **Copie esse ID completo** (começa com `template_`)

---

## 🔑 PASSO 3: Encontrar a Public Key

1. **No menu lateral esquerdo**, clique em **"Account"** (ou "Conta")
2. Procure por uma seção chamada:
   - **"API Keys"**
   - **"Public Key"**
   - **"Keys"**
3. Você verá algo como:
   ```
   Public Key: abcdefghijklmnop123456
   ```
4. **Copie essa chave completa**

---

## 💻 PASSO 4: Atualizar o Código

Agora que você tem todas as informações, abra o arquivo:
```
src/components/ContactSection.tsx
```

Encontre esta seção (linhas 8-12):

```typescript
const EMAILJS_CONFIG = {
  serviceId: 'service_qi45nud',        // ← Já está correto!
  templateId: 'seu_template_id',      // ← COLE O TEMPLATE ID AQUI
  publicKey: 'sua_public_key',         // ← COLE A PUBLIC KEY AQUI
};
```

**Substitua:**
- `'seu_template_id'` pelo Template ID que você copiou (ex: `'template_abc123xyz'`)
- `'sua_public_key'` pela Public Key que você copiou (ex: `'abcdefghijklmnop123456'`)

**Exemplo final:**
```typescript
const EMAILJS_CONFIG = {
  serviceId: 'service_qi45nud',
  templateId: 'template_abc123xyz',      // ← Seu Template ID aqui
  publicKey: 'abcdefghijklmnop123456',   // ← Sua Public Key aqui
};
```

---

## ✅ PASSO 5: Verificar o Template

Certifique-se de que seu template no EmailJS está usando estas variáveis:

- `{{name}}` - Nome do remetente
- `{{email}}` - Email do remetente
- `{{title}}` - Assunto da mensagem
- `{{message}}` - Mensagem do usuário
- `{{time}}` - Data e hora do envio

O código já está configurado para enviar essas variáveis corretamente! ✅

---

## 🧪 PASSO 6: Testar

1. **Instale as dependências** (se ainda não fez):
   ```bash
   npm install
   ```

2. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```

3. **Preencha o formulário de contato** no site
4. **Clique em "Enviar Mensagem"**
5. **Verifique sua caixa de entrada** (e a pasta de spam) para ver se o email chegou

---

## 🆘 Problemas Comuns

### ❌ Erro: "Invalid template ID"
- **Solução:** Verifique se copiou o Template ID completo (começa com `template_`)

### ❌ Erro: "Invalid public key"
- **Solução:** Verifique se copiou a Public Key completa (sem espaços)

### ❌ Email não chega
- Verifique a pasta de **spam/lixo eletrônico**
- Confirme que o campo **"To Email"** está preenchido no template
- Verifique se o serviço de email está ativo no EmailJS

### ❌ Template não encontrado
- Certifique-se de que está usando o Template ID correto
- Verifique se o template está salvo no EmailJS

---

## 📝 Resumo das Informações Necessárias

| Item | Onde Encontrar | Exemplo |
|------|----------------|---------|
| **Service ID** | Email Services | `service_qi45nud` ✅ (já configurado) |
| **Template ID** | Email Templates → Seu template | `template_abc123xyz` |
| **Public Key** | Account → API Keys | `abcdefghijklmnop123456` |
| **To Email** | Template → Campo "To Email" | `vendas@dicarnes.com.br` |

---

**Precisa de mais ajuda?** Verifique o console do navegador (F12) para ver mensagens de erro detalhadas.
