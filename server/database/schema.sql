-- GeoIF - schema do banco (PostgreSQL)
-- Tabela exatamente como especificada (inclui a grafia "fluorecencia").
CREATE TABLE IF NOT EXISTS amostras_minerais (
  id SERIAL PRIMARY KEY,
  nome_amostra VARCHAR(150) NOT NULL,
  familia VARCHAR(100),
  nome_popular VARCHAR(150),
  cor VARCHAR(50),
  brilho VARCHAR(100),
  transparencia VARCHAR(100),
  habito_cristalino VARCHAR(150),
  textura VARCHAR(100),
  clivagem VARCHAR(100),
  dureza NUMERIC(3,1),
  magnetismo VARCHAR(3),
  fluorecencia VARCHAR(3),
  composicao TEXT,
  descricao TEXT,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices auxiliares (não alteram colunas)
CREATE INDEX IF NOT EXISTS idx_amostras_nome ON amostras_minerais (LOWER(nome_amostra));
CREATE INDEX IF NOT EXISTS idx_amostras_familia ON amostras_minerais (familia);
CREATE INDEX IF NOT EXISTS idx_amostras_criado_em ON amostras_minerais (criado_em DESC);
