import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, Image, FlatList, TouchableOpacity, ScrollView } from 'react-native';
// Nova importação corrigida para evitar o erro de 'deprecated'
import { SafeAreaView } from 'react-native-safe-area-context';

// Lista JSON com as 8 imagens pedidas no exercício
const imagensJson = [
  { id: '1', uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARMAAAC3CAMAAAAGjUrGAAAAjVBMVEXuHCX//wDtACb70wzuFSXuDSbuACX/+gD/+AD+8wT//AD82gzvLiP97Af84QryYx7zbR3zcR34sBT5uxL5whHwSCH1jRn4rhTyXB/72Az2oRfvNiP6yhDwOyH3qBb95An2mRj0gBv2kxjyYh7xWh/xTiDxTSD6xxH0iBv4tRPzehz1jRr7zw7vJyT+7wXWzE21AAAEm0lEQVR4nO3caVfiMBQG4OaSlK1lkUUEyyIgywD//+dNQktBQUg6ODThfb7M8ahz2re5WYueBwAAAABPTvBHX0Hu0GSOUBIi+afDBsgktu1yklnwoMIefSm5QSv2GpDwQ1b2H30tuUFlxja9N8ZCevSl5IZostgbMklRIc6kFpF49LX8Mu1BhAdJQ2GFBjndVnhnq/mTVGepUn/wq1f1WNTq6bUUOTFJ7drjjsOTFCq9aNUB35aSQNpNj4gcjoR/srJWJiJkrPhek5nMXM5DoVfGdNYvor1YRkQDmUnkeCQeycc/1GkocbnQkDHXI5GlYzYxlbNZp4dhifqq1zQYQ0Sz5Hwmocqkb9JQtCrNYjzaj65Gqzr+4xduiEvnH4aST/dWPjSKMxlnrAcaRYftN1daTFI6cqmbNZNqJVChCKrXHQmFxocFTMbioRUrb4WgXtWZEZpqh0wyFo8KtexN5X8zcSST44ZI1uIRDfm7FdORK8/o47j632Yqnv36R2m4Mv5Q9ZjJR4YHLWidjFtVO5sJndseI5F3de76s5eJ7NLS860cdVrVwne1k0zY2XcLteW1UMSydPLbdobir5ihW0NJtO6/py2lauVGEzUrJonUBrf6CC5kfaluerdjtnYp5L3pRzLUe+77g7AB8d6f9tDKoYcflnw3FaeaT12tDlqkOlxrT3xoXtaJZCO0nzkxZvuGgRCL25F0DfpLKusdheQaTW4kEnZMbpIK2WbA+ULR6FokLbMDcu7GeSBXZzo/aZpWghORSNT4YapSDezvHLIir3Apkr6Vk9F7ocaFSJw/ubmO2hc7EyunovfiX+xQ2s/cUMSl0pGeORNqXc7EmS3EDPzi5UxaGRqKI0OVqF+OhJXMX5EWXTcK7kvpjN9PvqgbFw+F5r+TR3TcSi3P6PRIw7h4eJCp4HJH9NIMFr58yNQJ0+IxvT8xYRUXehRKt6uTbWjhp8U0MywENflbO1A8lGy2jaK0VdA6yWSl3VB4fAgkR7AC+T73guB3rva/ELP49l9OV3wUxKc9O91MeH31smq19x10uCuXWM3mj3/F2yfF+te7P2xgz3Tv7LRr/p6wdUgdxxS8swZBPTUcvWoXDwUn581rqwcfPmfqyPzCUxViY1A8qml1k0TCyOpI1KvQu/nlW+C0NHpZ1lM/r9j+fiiV2v6PgydFO5OzicM2jOW7Ufxzee0GhN83mG2okbj0lmlNkCv8xuUb3J3qmmpbNQA99W7UF7JrasnOmqIaPod9QKN4ccBpePX9nWeyTccv0v2gpftsnrreFarkDL0glG9orPc502cQbfcvYVA984c4HLRrT4lEoLaQHn0peSGmcs3cD0aMLZDJQbqL68Q+/Z2IZBu3Onf6rxUYOZ4ehv0AqeyJ4OQFjeoUoUh+ejJW3HTdeN3xX9HhXLk9c/vPn+jbH3WENeu36O9IrNnmIyJRfPa33k7wnq8KhprW773eUdKB0EL/pPBZcI99IpNvaIJh+Ax6EwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPjqLwImK0dGq1vvAAAAAElFTkSuQmCC' },
  { id: '2', uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARMAAAC3CAMAAAAGjUrGAAAA7VBMVEX+ywDqKDk0sjP////jxw1StisxtDNPnTTSQzjsJTkxsTBNvEzZ79n+yQAusS0mryX+9PXqIjT//vn4/fiT1JPp9+npGy/pBSPsO0v/+fr2qrDpGC3pECj+0TH+2F/+4oT+zhz+00H//PH/8MX+7bT/99n/++jw3HdRvFNnw2cSqxCl3KWu3a3g8uDw+fBDt0LA5r/vZm/96evzkJfsQ1HygYn5y8772NvxdH/tUFz+4W3+43n/+N3+7Ka74LF5x3jO7s6a1pphwmCHz4duxm6At23QOCzkp6L6wMb2pq31maHrMkL4xsnvXmnvbnfyiavJAAAGrUlEQVR4nO2baVviSBCAIb3rLgESGiRyeKDCDJ6ggIqO4jUzKOj//zkbDhXoQxO7q7NOvV/FPJU3XdXV3UkshiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIEnUqpgOIHmvna6ZDiBzrtXXTIUSODbJhOoSoUamSasV0EBFjM0uym6aDiBbpC0LIRdp0GJEive072UYnc5ARpoOIFOnzsZNzHChvpGtjJzV08sba1tjJVsV0INEhvZEdO8lu4EB5ZZtM2DYdSHTY/DF18gPbthemqTNKHtOhRIYqeaFqOpSosFl7dVLD5JlwQd64MB1MRLiccXJpOphosPZtxsk33IEcsU5mwR1In/TlnJNLbGV9J9k5J1l04s/EZB6cjWPp6oKTKg6U2NaCky3TARknvZ5dcJJd/9MHCpM6mDyxSo1xUquYDuovs3xfLCd+QfluOKbY32a5YpQQcmU4pphlErt+zXGSqttGozLrxOnlOE5yPcdoVGadWHscJYTsmQ3KqBM7meI6SSWNJo9RJ84OVwkhO0aTx6gTl586fvK4JsMy6mQ3L3CS3zUZlkkndlKghBCjBcWkE2HqGE4eo04OhE4O/lAnzi2vYZuQuzU48xh04u4LlRCyb3CgmHNiW/yGbULKMldl1TmxA+Lei2biEfl7N+gFld2JMid2sp4Mhix1/OQJeLW6uulboZOrg1QgDqVODoNd7KAZQSeWxd0LgSJVV3cjCp047rL80esjt+wqnLtVzjt+2TQzVFJ+QVZ4H2rnYvedwqmH/braZkZxf+I4y7IZVgf5ZUdxz6u6Z7OdW9j8Se04qrs79X2s4+6J1zGqye2pHiSWlt7eL7XiBa9a8j2lxXWKlvWOW29CDJVcU3FxnaJnDeg0AFqVw5uGng0FTeti277VnT8HO7qWztr2Cpxdva1Kc1fbrpO+/RPbvdPXqvhNib79FZ17Ss5OU5OS63uNSvTus/mlVouSm6TW3Vq9e4+2I91MC0e+p3OQWPr3Y13rSnGr0mzo3r7Wvkdtq10V5m80NPML6N+3t90ddatCxTslfCDOMtzkvpr8yaneKeEDcr5jWz0Vrf7hnQVyOgh05uUufT5/rhsAeTMC6hzQdvc+N1QO94GMAJ6N2k5Pdhb6Hqk7zU3JDIDnxU49/KqwWQd8zwDyDN2xeiGV9GCK6xTY9wpcwcufclJJsFIyBvhdC8cK3qo0NW2nCYF+/8S9Czr9HN5Bv54D7cQJXmf3oV/jAnbC/xBDzjX0i6HQ9YT7IYYc8M80gJ0siV+JFQP9mQasE7sRai5uwCYPrBPnNoQSQoBflgXu2W5CObmBnY1hnQg/xJAD/JkGqBO7EUoJ9GcaoE5Cpg508sA6CXuuDvuZBuhegeRDDDmwn2lAOpF+iCEH9DON2BIg4TcfU5Bhxv6B42f4A8H8T8A4Y/+C8et3aCWE/P4FF2gsAcagL73rovSv/QFcoLE4FPToWHLPx63VlvTvRxQsUkAnLcktnx6txlefTiW/aH1FJ5LUyZTanv8Lr13KCH/TH4BFCuaEtoX3e9wZTAYBjZ8J8yfTBRsoYE68juhuT9o08fIrWjgR/azjQYUK5mRFcLOZh5XZAUBXHgXj6WQFKlS43OHf6enZ4uP3zgSl9svljnfGvc8+p0rQbon7W8aeLqCc8FPnpbjOQwdnvAYOLHmAnNACp0qcdj1+PiS8Lid/MgWg7AFyUm4xTz5TGoiTgcYfGInFVhkmWKhxMmQGSYfKHjulHWaoDIEKCowTyuTC8Om9h17uLja+p0BtG4yTcms+E4qPhfefOS0stCpQyQOUO/OP/PRImjcvULqwKuxrj3MMiJP51Cn24x8tDF6iNFubgZIHxsnsWuf4cfXjd5aY31XpfB0n8ZnG9CTg5pB3NNPtlTTFNw+EE9p+e9aldtBH7ZfatzEW+L/DAOLk6LWUPAk6V+m/e0+v8w/IDiSEk9Vp6hSH7XBdl1cYTkttaVVxbDxAnGSmxZW74vsIND4ttZkv4oR2JxPp84eaEsE16POk1ELMxgBOJqnT/+Sq1iuUoJIHYpwcj7ahPzFIppehndGFvsQ48Z6L5OTdFd9HKHeHpPisf3Gs30m5n3mQ7JQEgQ4eMn3960DtTmi71CmrGvC03Cm1E+//7nPoHycFpb0nLRQUXo0PQI3V/lxVA3de/P8BnbCgExZ0woJOWNAJCzphQScs6IQFnbCgExZ0woJOWNAJCzphQScs6IQFnbCgExZ0woJOWNAJCzphQScs6IQFnbCgExZ0woJOWP4D8IVlvEqx+2gAAAAASUVORK5CYII='},
  { id: '3', uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARMAAAC3CAMAAAAGjUrGAAAAGFBMVEUtKkqlGTH09fiiACHPoaj3+/3///8AADP2wT/MAAABGElEQVR4nO3csQ3CABAEwTe2of+OyX8lUhPMVHDaAm4Otnl6wB/SpDQpTUqT0qQ0KU1Kk9KkNClNSpPSpDQpTUqT0qQ0KU1Kk9KkNClNSpPSpDQpTWpOtrnY5mabF5smpUlpUpqUJqVJaVKalCalSWlSmpQmpUlpUpqUJqVJaVKalCalSWlSmpQmpUlpUvNmmw/bAAAAAAAAAAAAAAAAAAAAAL89fQ7wh/xalP+T0qQ0KU1Kk9KkNClNSpPSpDQpTUqT0qQ0KU1Kk9KkNClNSpPSpDQpTUqT0qQ0KU1qbra52OZkm4NNk9KkNClNSpPSpDQpTUqT0qQ0KU1Kk9KkNClNSpPSpDQpTUqT0qQ0KU1Kk9KkNClN6guCHexVxL7UcwAAAABJRU5ErkJggg=='},
  { id: '4', uri: 'data:image/png;base64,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'},
  { id: '5', uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARMAAAC3CAMAAAAGjUrGAAAAilBMVEXOESYAKGj////QECSxFzgAKWsAJmcAAFsAH2QAJGYAGmIAFmEAGGEAE2AAIWUAAFoWMW2Ol7D19/rU2eMADV4ABl15haSbo7m7wdAALGwcOHEzRnlJWobr7vOCjKhicZXh5OtaaI8/T32dprxRYosoQXfL0Nyvt8nm6e9mdJczSXyDj6sACV1xfp4EB1TzAAADZ0lEQVR4nO3d7VLiMABGYciuKbS0QCkoAgIq6Cre/+2tXdfRIchH23mj5Tz7c/9kzmA/QhIaDQAAAAAAAAAAAAAAAAAAAAAA4PiFbY3f2Na4wLZGE9to4qKJiyYumrho4voeTay17dd/1voeyD/+mySdLIiTZu+610ziIOskvgfkuYkNh/G0/zCYpSaXzgYP/Wk8DP1+Xjw2sa1h62b9VuOzdH3z+j8es/hrEnbnV06Pd1fzYcfbyHw1CbOXxZdFco+jrOPps+KnSdL9M9tbJDcbBX6utz6a2Gw1OFgkt3jKfHxUPDRpB/2jiuT6QVs/QH2T1nh9dBJj1uOWfITyJp2Je/fdJ53Ib0DqJvH0pCK5aSweo7hJPD85iTFzcRRtk/C+QBJj7kPpKKVNWqtCSYxZSS+0yibt8WmX1w/pWHlLFjaxwXFParsMAuHDm7DJ5rJwEmMuN7qB6pokp9+FP7vVvfvomnT3vwcfsujKRiprEj2XSmLMTaQaqqqJDYvec96lshlJVZPo+Hfhr/RVHxRRExsdnkM6ZFazJuGodBJjRqJHfFGTEo9rHwaBZrCaJu1eBUmM6Wme8DVNKrjC5i41VxRNk0r+dGR/PJomcSVJjNFMLkmatJYVNVlK5lEkTaIyb8SfaS4okibZ118Mn+YqUwxX0iQo90r8YSG5yEqaxGXf/96lku9KFU1s4XlYp8m4Nk2uK0pizHVdmrQnlTWZKJ7uFU2S28qaSGZl+Zy4uJ64NPedqpLU575T4fOJ5CWQ51gX7zsuzXvxXUVNavRezPzJDsyzuZiPdVU00VareXu+39mB7wFdfF/sslH5x/tZJFqAwvoTl2ydUqv0OiXZFsGfs57tuXbr2Zq29LpH2aph1se6lOuoy7wd39VyHXWzOSyx3l63Yli8L6PwE34qeqp/o92/81SwyVNt9++83pAL7vPSbpNkP6CLfaMu+f7icHXi/uKVdoNk8wfsQ784g33onFewE+da7JJ0Xw7vXUnP6fyTXBiPHvcWmfUjX6cHeTxPKVjuOU9pOVTNNLq8nru1iUY7z90axZvzPHcrZ8Nh5pzPlp3x+Wz/vZ3jN+Ycvy2c9/jd0cRFExdNXDRx0cTF7yC4+L0MF7+r4vL9UzcAAAAAAAAAAAAAAAAAAAAAAHxHfwGnaafexprySAAAAABJRU5ErkJggg=='},
  { id: '6', uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGZsXHqqiDo4bSk5tMZhkHwSZnO3rrZKQM_Q&s' },
];

export default function App() {
  const [nome, setNome] = useState('');
  const [capital, setCapital] = useState('');
  const [populacao, setPopulacao] = useState('');
  const [regiao, setRegiao] = useState('');

  const buscarNome = async () => {
 
    try {
      const response = await fetch(`https://restcountries.com/v3.1/name/${nome}`);
      const data = await response.json();

      if (data.erro) {
        Alert.alert('Erro', 'CEP não encontrado.');
        <Text style={styles.sectionLabel}>País: {setNome}</Text>
     
        return;
      }

      setCapital(data[0].capital);
      setPopulacao(data[0].population);
      setRegiao(data[0].region);
    } catch (error) {
      Alert.alert('Erro', 'Falha ao buscar o CEP na rede.');
    }
  };

  const enviarDados = () => {
    Alert.alert('Sucesso', 'Dados enviados');
    <Text style={styles.sectionLabel}>País: {setNome}</Text>
  };

  // Função tipada corretamente para o TypeScript
  const renderCard = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.uri }} style={styles.cardImage} resizeMode="contain" />
    </View>
  );
  
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        
        {/* Cabeçalho e Lista de Imagens */}
        

        {/* Formulário */}
        <View style={styles.formContainer}>
        <Text style={styles.headerTitle}>App Consulta de Países</Text>
        <Text style={styles.sectionLabel}>Turma PPJA</Text>  

        <View style={styles.carouselContainer}>
          <FlatList
            data={imagensJson}
            keyExtractor={(item) => item.id}
            renderItem={renderCard}
            horizontal // Ativa o scroll horizontal pedido no exercício
            showsHorizontalScrollIndicator={false}
          />
        </View>
         
          
          
          <TextInput
            style={styles.input}
            placeholder='Somente Letras'
            value={nome}
            onChangeText={(texto) => setNome(texto.replace(/[0-9]/g, ''))} // Remove qualquer letra digitada
            onBlur={buscarNome} // Busca o CEP ao sair do campo
          />

    

      

          <TouchableOpacity style={styles.button} onPress={buscarNome}>
            <Text style={styles.buttonText}>Consultar</Text>
          </TouchableOpacity>
          <Text style={styles.sectionLabelNome}>País: {nome}</Text>
          <Text style={styles.sectionLabel2}>Capital: {capital}</Text>
          <Text style={styles.sectionLabel2}>População: {populacao}</Text>
          <Text style={styles.sectionLabel2}>Região: {regiao}</Text>

        
        </View>

          <Text style={styles.sectionLabel}>Alunos: Ryan David, Milena Magaldi e Lucas Gonçalves</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  container: {
    padding: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6e182c', // Grená
    textAlign: 'center',
    marginBottom: 15,
    marginTop: 20,
  },
  carouselContainer: {
    marginBottom: 30,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 3, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  card: {
    width: 80,
    height: 80,
    marginHorizontal: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#01633d', // Borda Verde
  },
  cardImage: {
    width: 60,
    height: 60,
  },
  formContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    borderTopWidth: 5,
    borderColor: '#6e182c', // Borda Grená
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#01633d', // Verde
    marginBottom: 20,
    textAlign: 'center',
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: 'regular',
    color: '#333',
    marginTop: 10,
    marginBottom: 10,
    alignSelf: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingBottom: 5,
  },
  sectionLabelNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingBottom: 5,
  },
  sectionLabel2: {
    fontSize: 16,
    color: '#333',
    fontWeight: 'regular',
    marginTop: 10,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingBottom: 5,
  },
  label: {
    fontSize: 14,
    color: '#555',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
    backgroundColor: '#fafafa',
  },
  button: {
    backgroundColor: '#6e182c', // Fundo Grená
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  }
});