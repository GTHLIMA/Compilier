import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  TouchableOpacity,
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
  // Dimensions,   
  // PixelRatio,   
} from "react-native";
import { Topo } from "./components/Topo";
import { Resultado } from "./components/Resultado";

// const { width, height } = Dimensions.get("window"); 

export default function App() 
{
  const [peso, setPeso] = useState<string>("");
  const [altura, setAltura] = useState<string>("");
  const [imc, setIMC] = useState<number | undefined>(undefined);
  const [classificacao, setClassificacao] = useState<string | undefined>( undefined,);
  const [erro, setErro] = useState<string | undefined>(undefined);

  function validarCampos()
  {
    const pesoNum = parseFloat(peso);
    const alturaNum = parseFloat(altura);

    if (!peso || !altura || isNaN(pesoNum) || isNaN(alturaNum)) {
      setErro("Preencha o peso e a altura");
      return;
    }

    setErro(undefined);
    calcularIMC();
  }

  function calcularIMC() 
  {
    let imcCalculado =
      parseFloat(peso) / (parseFloat(altura) * parseFloat(altura));

    setIMC(imcCalculado);

    if (imcCalculado < 18.5) {
      setClassificacao("Abaixo do peso");
    } else if (imcCalculado < 25) {
      setClassificacao("Peso normal");
    } else if (imcCalculado < 30) {
      setClassificacao("Sobrepeso");
    } else {
      setClassificacao("Obeso");
    }
  }

  return (
    <View style={styles.container}>
      <Topo />

      <View style={styles.form}>
        {erro && (
          <View style={styles.alerta}>
            <Text style={styles.alertaText}>{erro}</Text>
          </View>
        )}

        <Text style={styles.label}>Peso</Text>
        <TextInput
          style={styles.input}
          onChangeText={setPeso}
          placeholder="Digite seu peso"
          keyboardType="numeric"
        />

        <Text style={styles.label}>Altura</Text>
        <TextInput
          style={styles.input}
          onChangeText={setAltura}
          placeholder="Digite sua altura"
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.btn} onPress={validarCampos}>
          <Text style={styles.btnText}>Calcular</Text>
        </TouchableOpacity>

        <Resultado imc={imc} classificacao={classificacao} />
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

//Errmm... Esqueci o nome, mas é o enfeite. Lembrete para o Gustavo do futuro. OBS: Deixe responsivo quando tiver entediado ou se Edemilton cobrar.

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#06C",
  },
  form: {
    backgroundColor: "#FFF",
    height: "100%",       
    borderTopStartRadius: 30,
    borderTopEndRadius: 30,
    padding: 30,          
  },
  alerta: {
    backgroundColor: "#F00",
    borderRadius: 10,
    padding: 15,          
    marginBottom: 20,     
    alignItems: "center",
  },
  alertaText: {
    color: "#FFF",
    fontSize: 18,         
    fontWeight: "bold",
  },
  label: {
    fontSize: 22,         
    marginBottom: 10,     
  },
  input: {
    backgroundColor: "#DDD",
    borderRadius: 10,
    fontSize: 22,         
    padding: 10,          
    height: 60,           
    marginBottom: 20,     
  },
  btn: {
    backgroundColor: "#F90",
    padding: 15,          
    height: 60,           
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,     
  },
  btnText: {
    color: "#FFF",
    fontSize: 22,         
  },
});