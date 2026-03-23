import mongoose from "mongoose";

const consultaIngredientesSchema = new mongoose.Schema({
  produto: {
    type: String,
    required: true
  },

  partes: [
    {
      nome: String,
      ingredientes: [
        {
          nome: String,
          quantidade: Number,
          unidade: String,
          custo: Number
        }
      ]
    }
  ],

  custoTotal: Number,
  precoVenda: Number,
  lucro: Number,

  quantidadeProduzida: Number,

  data: {
    type: Date,
    default: Date.now
  }
});

consultaIngredientesSchema.pre("save", function() {
  let total = 0;

  (this.partes || []).forEach(parte => {
    (parte.ingredientes || []).forEach(ing => {
      total += ing.custo || 0;
    });
  });

  this.custoTotal = total;

  if (this.precoVenda && this.quantidadeProduzida) {
    const faturamento = this.precoVenda * this.quantidadeProduzida;
    this.lucro = faturamento - total;
  }
});
export default mongoose.model("ConsultaIngrediente", consultaIngredientesSchema);