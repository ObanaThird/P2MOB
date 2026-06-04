import { MaterialIcons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Alert, FlatList, Text, TouchableOpacity, View } from "react-native";
import ItemGasto from "../components/ExpenseItem";
import { excluirGasto, iniciarBanco, listarGastos } from "../database/database";
import { estilos } from "../styles/styles";

export default function TelaInicial({ navigation }) {
  const [gastos, setGastos] = useState([]);

  useEffect(() => {
    iniciarBanco();
    const atualizar = navigation.addListener("focus", () => {
      listarGastos((dados) => {
        setGastos(dados);
      });
    });
    return atualizar;
  }, [navigation]);

  const handleExcluirGasto = (id) => {
    Alert.alert(
      "Confirmar Exclusão",
      "Tem certeza que deseja apagar este gasto?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => {
            excluirGasto(id, () => {
              listarGastos((dados) => setGastos(dados));
            });
          },
        },
      ],
    );
  };

  const totalGastos = gastos.reduce((soma, item) => soma + item.valor, 0);

  return (
    <View style={estilos.container}>
      <TouchableOpacity
        style={[estilos.botao, { flexDirection: "row", gap: 8 }]}
        onPress={() => navigation.navigate("AddExpenseScreen")}
      >
        <MaterialIcons name="add-circle-outline" size={22} color="#FFFFFF" />
        <Text style={estilos.textoBotao}>Novo Gasto</Text>
      </TouchableOpacity>
      <FlatList
        data={gastos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <ItemGasto
            descricao={item.descricao}
            categoria={item.categoria}
            valor={item.valor}
            data={item.data}
            onDelete={() => handleExcluirGasto(item.id)}
            onEdit={() =>
              navigation.navigate("AddExpenseScreen", { gasto: item })
            }
          />
        )}
      />
      <View style={estilos.totalContainer}>
        <Text style={estilos.textoTotal}>Total de Gastos:</Text>
        <Text style={estilos.valorTotal}>
          R${" "}
          {totalGastos
            .toFixed(2)
            .replace(".", ",")
            .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}
        </Text>
      </View>
    </View>
  );
}
