import { View, Text, FlatList, StyleSheet } from "react-native-web";
import { useRoute } from "@react-navigation/native";
import { useEffect, useState } from 'react';
import CardMovies from '../../componentes/cardFilmes';
import Pesquisa from "../../componentes/pesquisa";


export default function PesquisaFilmes() {
  const route = useRoute();
  const [filmes, setFilmes] = useState([]);

  useEffect(() => {
    async function buscaFilmes() {
      const url = `https://api.themoviedb.org/3/search/movie?query=${route.params.Pesquisa}&include_adult=false&language=pt-BR&page=1`;
      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5MDE1YjczMTBjZmI3NTFmOTdhYWFjNjlmZDI2ZGFhNiIsIm5iZiI6MTc1NTAyMTU2Ny4xMjYwMDAyLCJzdWIiOiI2ODliODBmZmI0Njc5ZDQzOTMxYTMyOTYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.RW8QpCYzq7VeUfG6uoRI8IzufbY9VHRcipUd4oCoOvw'

        }
      };

      try {
        const response = await fetch(url, options);
        const data = await response.json();
        setFilmes(data.results || []);
      } catch (error) {
        console.error("Erro ao buscar filmes:", error);
      }
    }

    buscaFilmes();
  }, [route.params.Pesquisa]);

  return (
    <View style={styles.container}>
      <View style={styles.listaContainer}>
        <Text style={styles.tituloLista}>
          Resultados para: "{route.params.Pesquisa}"
        </Text>

        {filmes.length === 0 ? (
          <Text style={{ padding: 16 }}>Nenhum filme encontrado.</Text>
        ) : (
          <FlatList
            data={filmes}
            horizontal
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <CardMovies
                titulo={item.title}
                nota={item.vote_average}
                imagem={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                sinopse={item.overview}
              />
            )}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: '#A52A2A',
    paddingTop: 40,
  },
  listaContainer: {
    marginVertical: 20,
  },
  tituloLista: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 16,
    marginBottom: 10,
  }
});
