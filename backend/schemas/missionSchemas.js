const { z } = require('zod');

const createMissionSchema = z.object({
  descricao: z.string().min(5, 'Descrição deve ter no mínimo 5 caracteres'),
  recompensa_ouro: z.number().int().min(1, 'Recompensa mínima é 1 ouro'),
  heroi_id: z.number().int().positive('Herói é obrigatório')
});

const updateMissionStatusSchema = z.object({
  status: z.enum(['Em andamento', 'Concluída', 'Falhou'], {
    errorMap: () => ({ message: 'Status inválido' })
  })
});

module.exports = { createMissionSchema, updateMissionStatusSchema };