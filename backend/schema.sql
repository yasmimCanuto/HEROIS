CREATE DATABASE IF NOT EXISTS portal_herois
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE portal_herois;

-- =====================
-- TABELA: USUARIOS
-- =====================
CREATE TABLE IF NOT EXISTS usuarios (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nome        VARCHAR(100)  NOT NULL,
  email       VARCHAR(100)  NOT NULL UNIQUE,
  senha_hash  VARCHAR(255)  NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- =====================
-- TABELA: GUILDAS
-- =====================
CREATE TABLE IF NOT EXISTS guildas (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nome        VARCHAR(100)  NOT NULL,
  nivel       INT           DEFAULT 1,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- =====================
-- TABELA: HEROIS
-- =====================
CREATE TABLE IF NOT EXISTS herois (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nome        VARCHAR(100) NOT NULL,
  classe      ENUM('Guerreiro','Mago','Arqueiro','Ladino') NOT NULL,
  poder       INT          NOT NULL,
  avatar_url  VARCHAR(500) DEFAULT NULL,
  guilda_id   INT          NOT NULL,
  usuario_id  INT          NOT NULL,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_heroi_guilda   FOREIGN KEY (guilda_id)  REFERENCES guildas(id),
  CONSTRAINT fk_heroi_usuario  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  CONSTRAINT chk_poder CHECK (poder BETWEEN 0 AND 100)
) ENGINE=InnoDB;

-- =====================
-- TABELA: MISSOES
-- =====================
CREATE TABLE IF NOT EXISTS missoes (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  descricao        VARCHAR(500) NOT NULL,
  status           ENUM('Em andamento','Concluída','Falhou') DEFAULT 'Em andamento',
  recompensa_ouro  INT DEFAULT 0,
  heroi_id         INT NOT NULL,
  created_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_missao_heroi FOREIGN KEY (heroi_id) REFERENCES herois(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================
-- SEED: GUILDAS
-- =====================
INSERT INTO guildas (nome, nivel) VALUES
  ('Ordem da Espada',      5),
  ('Círculo dos Magos',    4),
  ('Guardiões da Floresta',3),
  ('Sombras da Noite',     2),
  ('Cavaleiros do Amanhecer',4);