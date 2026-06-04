import { MaterialIcons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useEffect, useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { adicionarGasto, editarGasto } from "../database/database";
import { estilos } from "../styles/styles";

export default function TelaCadastro({ route, navigation }) {
  const gastoParaEditar = route?.params?.gasto;

  const [descricao, setDescricao] = useState(
    gastoParaEditar ? gastoParaEditar.descricao : "",
  );
  const [categoria, setCategoria] = useState(
    gastoParaEditar ? gastoParaEditar.categoria : "",
  );
  const [valor, setValor] = useState(
    gastoParaEditar
      ? gastoParaEditar.valor
          .toFixed(2)
          .replace(".", ",")
          .replace(/\B(?=(\d{3})+(?!\d))/g, ".")
      : "",
  );
  const [data, setData] = useState(gastoParaEditar ? gastoParaEditar.data : "");
  const [showDatePicker, setShowDatePicker] = useState(false);

  useEffect(() => {
    if (gastoParaEditar) {
      navigation.setOptions({ title: "Editar Gasto" });
    }
  }, [gastoParaEditar, navigation]);

  const handleValorChange = (texto) => {
    const apenasNumeros = texto.replace(/[^0-9]/g, "");
    if (!apenasNumeros) {
      setValor("");
      return;
    }
    const valorCalculado = (parseInt(apenasNumeros, 10) / 100).toFixed(2);
    setValor(
      valorCalculado.replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
    );
  };

  const handleDateChange = (evento, dataSelecionada) => {
    setShowDatePicker(false);
    if (dataSelecionada) {
      const dia = String(dataSelecionada.getDate()).padStart(2, "0");
      const mes = String(dataSelecionada.getMonth() + 1).padStart(2, "0");
      const ano = dataSelecionada.getFullYear();
      setData(`${dia}/${mes}/${ano}`);
    }
  };

  const salvar = () => {
    if (!descricao || !categoria || !valor || !data) {
      Alert.alert("Atenção", "Todos os campos devem ser preenchidos");
      return;
    }

    const valorNumerico = parseFloat(
      valor.replace(/\./g, "").replace(",", "."),
    );
    if (isNaN(valorNumerico) || valorNumerico <= 0) {
      Alert.alert("Atenção", "O valor deve ser maior que zero");
      return;
    }

    if (gastoParaEditar) {
      editarGasto(
        gastoParaEditar.id,
        descricao,
        categoria,
        valorNumerico,
        data,
        () => {
          navigation.goBack();
        },
      );
    } else {
      adicionarGasto(descricao, categoria, valorNumerico, data, () => {
        navigation.goBack();
      });
    }
  };

  return (
    <View style={estilos.container}>
      <TextInput
        style={estilos.input}
        placeholder="Descrição"
        value={descricao}
        onChangeText={setDescricao}
      />
      <TextInput
        style={estilos.input}
        placeholder="Categoria"
        value={categoria}
        onChangeText={setCategoria}
      />
      <TextInput
        style={estilos.input}
        placeholder="Valor"
        value={valor}
        onChangeText={handleValorChange}
        keyboardType="numeric"
      />
      <TouchableOpacity onPress={() => setShowDatePicker(true)}>
        <TextInput
          style={estilos.input}
          placeholder="Data (DD/MM/AAAA)"
          value={data}
          editable={false}
          pointerEvents="none"
        />
      </TouchableOpacity>
      {showDatePicker && (
        <DateTimePicker
          value={new Date()}
          mode="date"
          display="default"
          onChange={handleDateChange}
        />
      )}
      <TouchableOpacity
        style={[estilos.botao, { flexDirection: "row", gap: 8 }]}
        onPress={salvar}
      >
        <MaterialIcons name="save" size={22} color="#FFFFFF" />
        <Text style={estilos.textoBotao}>
          {gastoParaEditar ? "Atualizar Gasto" : "Salvar Gasto"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
