const { z } = require('zod');

const createHeroSchema = z.object({
  nome: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  classe: z.enum(['Guerreiro', 'Mago', 'Arqueiro', 'Ladino'], {
    errorMap: () => ({ message: 'Classe inválida. Use: Guerreiro, Mago, Arqueiro ou Ladino' })
  }),
  poder: z.number().int().min(0, 'Poder mínimo é 0').max(100, 'Poder máximo é 100'),
  avatar_url: z.string().url('URL do avatar inválida'),
  guilda_id: z.number().int().positive('Guilda é obrigatória')
});

const updateHeroSchema = z.object({
  nome: z.string().min(3).optional(),
  classe: z.enum(['Guerreiro', 'Mago', 'Arqueiro', 'Ladino']).optional(),
  poder: z.number().int().min(0).max(100).optional()
});

module.exports = { createHeroSchema, updateHeroSchema };