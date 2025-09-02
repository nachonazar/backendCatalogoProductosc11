import mongoose, { Schema } from "mongoose";

const productoSchema = new Schema({
  nombreProducto: {
    type: String,
    required: true,
    minlength: 2,
    maxlenght: 100,
    unique: true,
  },
  precio: {
    type: Number,
    required: true,
    minlength: 50,
    maxlenght: 1000000,
  },
  categoria: {
    type: String,
    required: true,
    enum: ["Infusiones", "Batidos", "Dulce", "Salado"],
  },
  imagen: {
    type: String,
    required: true,
    validate: {
      validator: (valor) => {
        return /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?(\.(jpg|jpeg|png|webp))$/.test(
          valor
        );
      },
    },
  },
  descripcion_breve: {
    type: String,
    required: true,
    minlength: 5,
    maxlenght: 250,
  },
  descripcion_amplia: {
    type: String,
    required: true,
    minlength: 10,
    maxlenght: 500,
  }
});

const Producto = mongoose.model("producto", productoSchema);

export default Producto;
