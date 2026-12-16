/**
 * Envio do formulário de contato.
 *
 * O site é estático e não tem servidor próprio, então o formulário usa um serviço de
 * recebimento de formulários (Web3Forms, Formspree, Getform...). Configure por variáveis de ambiente
 * (arquivo .env.local no seu computador, e no painel da hospedagem para o site publicado):
 *
 *   VITE_CONTACT_ENDPOINT    endereço do serviço que recebe o POST
 *   VITE_CONTACT_ACCESS_KEY  chave de acesso, se o serviço exigir (Web3Forms)
 *
 * Sem VITE_CONTACT_ENDPOINT o envio falha e o visitante vê o e-mail do estúdio.
 */
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;
const ACCESS_KEY = import.meta.env.VITE_CONTACT_ACCESS_KEY as string | undefined;

export interface ContactData {
  name: string;
  email: string;
  message: string;
}

export async function sendContact(data: ContactData, lang: string): Promise<void> {
  if (!ENDPOINT) throw new Error('Formulário sem destino configurado (VITE_CONTACT_ENDPOINT)');

  const body = new FormData();
  body.append('name', data.name);
  body.append('email', data.email);
  body.append('message', data.message);
  body.append('subject', `Contato pelo site (${lang})`);
  if (ACCESS_KEY) body.append('access_key', ACCESS_KEY);

  const res = await fetch(ENDPOINT, { method: 'POST', body, headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`Falha no envio: HTTP ${res.status}`);

  // Alguns serviços respondem 200 com { success: false }
  const json: unknown = await res.json().catch(() => null);
  if (json && typeof json === 'object' && 'success' in json && json.success === false) {
    throw new Error('O serviço recusou a mensagem');
  }
}
