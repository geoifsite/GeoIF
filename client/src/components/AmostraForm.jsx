import { useEffect, useRef, useState } from 'react';
import { Loader2, Save, X } from 'lucide-react';
import FormField from './FormField';
import { OPCOES_SIM_NAO } from '../utils/constants';

const VAZIO = {
  nome_amostra: '', familia: '', nome_popular: '', cor: '', brilho: '', transparencia: '',
  habito_cristalino: '', textura: '', clivagem: '', dureza: '', magnetismo: '', fluorecencia: '',
  composicao: '', descricao: '',
};
const LIMITES = {
  nome_amostra: 150, familia: 100, nome_popular: 150, cor: 50, brilho: 100, transparencia: 100,
  habito_cristalino: 150, textura: 100, clivagem: 100, composicao: 5000, descricao: 10000,
};

function validar(v) {
  const e = {};
  if (!v.nome_amostra.trim()) e.nome_amostra = 'Informe o nome da amostra.';
  Object.entries(LIMITES).forEach(([c, max]) => {
    if (v[c].length > max) e[c] = `Use no máximo ${max} caracteres.`;
  });
  if (v.dureza !== '') {
    const n = Number(String(v.dureza).replace(',', '.'));
    if (!Number.isFinite(n) || n < 0 || n > 10) e.dureza = 'Informe um número entre 0 e 10 (escala de Mohs).';
  }
  return e;
}

// Formulário reutilizado no cadastro e na edição.
export default function AmostraForm({ inicial, familias = [], enviando, erroGeral, errosServidor, rotuloEnviar, onSubmit, onCancelar }) {
  const [v, setV] = useState(VAZIO);
  const [erros, setErros] = useState({});
  const resumo = useRef(null);

  useEffect(() => {
    if (!inicial) return;
    const preenchido = { ...VAZIO };
    Object.keys(VAZIO).forEach((c) => {
      if (inicial[c] !== null && inicial[c] !== undefined) preenchido[c] = String(inicial[c]);
    });
    setV(preenchido);
  }, [inicial]);

  useEffect(() => {
    if (errosServidor) setErros((atual) => ({ ...atual, ...errosServidor }));
  }, [errosServidor]);

  const muda = (c) => (e) => {
    setV((a) => ({ ...a, [c]: e.target.value }));
    if (erros[c]) setErros((a) => ({ ...a, [c]: undefined }));
  };

  const enviar = (e) => {
    e.preventDefault();
    const encontrados = validar(v);
    setErros(encontrados);
    if (Object.keys(encontrados).length) {
      resumo.current?.focus();
      return;
    }
    const dados = { ...v, dureza: v.dureza === '' ? null : Number(String(v.dureza).replace(',', '.')) };
    onSubmit(dados);
  };

  const campo = (c, extra = {}) => ({
    id: c,
    value: v[c],
    onChange: muda(c),
    'aria-invalid': Boolean(erros[c]),
    'aria-describedby': erros[c] ? `${c}-erro` : extra.ajuda ? `${c}-ajuda` : undefined,
    className: `input ${erros[c] ? 'input-erro' : ''}`,
  });

  const texto = (c, rotulo, extra = {}) => (
    <FormField id={c} rotulo={rotulo} obrigatorio={extra.obrigatorio} erro={erros[c]} ajuda={extra.ajuda}>
      <input type="text" maxLength={LIMITES[c] + 50} {...campo(c, extra)} list={extra.lista} autoComplete="off" />
    </FormField>
  );

  const simNao = (c, rotulo) => (
    <FormField id={c} rotulo={rotulo} erro={erros[c]}>
      <select {...campo(c)}>
        <option value="">Não informado</option>
        {OPCOES_SIM_NAO.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </FormField>
  );

  const lista = Object.entries(erros).filter(([, m]) => m);
  const grupo = 'card p-6 sm:p-8';

  return (
    <form onSubmit={enviar} noValidate className="space-y-6">
      <div ref={resumo} tabIndex={-1} className="outline-none">
        {(lista.length > 0 || erroGeral) && (
          <div role="alert" className="rounded-lg border border-red-600/40 bg-red-600/10 p-4 text-sm">
            <p className="font-semibold text-red-700 dark:text-red-300">{erroGeral || 'Corrija os campos indicados:'}</p>
            {lista.length > 0 && (
              <ul className="mt-2 list-inside list-disc text-red-700 dark:text-red-300">
                {lista.map(([c, m]) => <li key={c}><a href={`#${c}`} className="underline">{m}</a></li>)}
              </ul>
            )}
          </div>
        )}
      </div>

      <fieldset className={grupo}>
        <legend className="px-1 font-display text-xl font-semibold">Identificação</legend>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2">{texto('nome_amostra', 'Nome da amostra', { obrigatorio: true })}</div>
          {texto('familia', 'Família', { lista: 'familias-existentes', ajuda: 'Escolha uma existente ou digite uma nova.' })}
          <datalist id="familias-existentes">{familias.map((f) => <option key={f.familia} value={f.familia} />)}</datalist>
          {texto('nome_popular', 'Nome popular')}
        </div>
      </fieldset>

      <fieldset className={grupo}>
        <legend className="px-1 font-display text-xl font-semibold">Características físicas</legend>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {texto('cor', 'Cor')}
          {texto('brilho', 'Brilho')}
          {texto('transparencia', 'Transparência')}
          {texto('habito_cristalino', 'Hábito cristalino')}
          {texto('textura', 'Textura')}
          {texto('clivagem', 'Clivagem')}
        </div>
      </fieldset>

      <fieldset className={grupo}>
        <legend className="px-1 font-display text-xl font-semibold">Propriedades</legend>
        <div className="mt-4 grid gap-5 md:grid-cols-3">
          <FormField id="dureza" rotulo="Dureza (Mohs)" erro={erros.dureza} ajuda="De 0 a 10, ex.: 6,5">
            <input type="text" inputMode="decimal" {...campo('dureza', { ajuda: true })} />
          </FormField>
          {simNao('magnetismo', 'Magnetismo')}
          {simNao('fluorecencia', 'Fluorescência')}
        </div>
      </fieldset>

      <fieldset className={grupo}>
        <legend className="px-1 font-display text-xl font-semibold">Informações adicionais</legend>
        <div className="mt-4 space-y-5">
          <FormField id="composicao" rotulo="Composição" erro={erros.composicao}>
            <textarea rows={3} {...campo('composicao')} />
          </FormField>
          <FormField id="descricao" rotulo="Descrição" erro={erros.descricao}>
            <textarea rows={6} {...campo('descricao')} />
          </FormField>
        </div>
      </fieldset>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button type="button" onClick={onCancelar} className="btn btn-secondary"><X size={16} aria-hidden="true" /> Cancelar</button>
        <button type="submit" disabled={enviando} className="btn btn-primary">
          {enviando ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <Save size={16} aria-hidden="true" />}
          {rotuloEnviar}
        </button>
      </div>
    </form>
  );
}
