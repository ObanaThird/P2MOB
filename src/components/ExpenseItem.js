import { MaterialIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";
import { estilos } from "../styles/styles";

export default function ItemGasto({
  descricao,
  categoria,
  valor,
  data,
  onDelete,
  onEdit,
}) {
  return (
    <View style={estilos.item}>
      <View style={estilos.itemHeader}>
        <Text style={estilos.titulo} numberOfLines={2}>
          {descricao}
        </Text>
        <View style={estilos.acoes}>
          <TouchableOpacity onPress={onEdit} style={estilos.botaoAcao}>
            <MaterialIcons name="edit" size={22} color="#660099" />
          </TouchableOpacity>
          <TouchableOpacity onPress={onDelete} style={estilos.botaoAcao}>
            <MaterialIcons name="delete" size={22} color="#DC3545" />
          </TouchableOpacity>
        </View>
      </View>
      <Text style={estilos.textoItem}>Categoria: {categoria}</Text>
      <Text style={estilos.textoItem}>Data: {data}</Text>
      <Text style={estilos.valorItem}>
        R${" "}
        {valor
          .toFixed(2)
          .replace(".", ",")
          .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}
      </Text>
    </View>
  );
}
