import { Text, View, TextInput } from "react-native-web";
import styles from "./style";
import AntDesign from '@expo/vector-icons/AntDesign';;
import { TouchableOpacity } from "react-native";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";


export default function Pesquisa(){
     

  const[Pesquisa,setPesquisa]=useState('');

const navigation = useNavigation();

  function testeBotao(){
    console.log(Pesquisa)
  }
  
  return(
        
  
        <View style= {styles.containerSearch}>

        
        <TextInput onChangeText={(texto)=>setPesquisa(texto)} style= {styles.inputSearch} placeholder="Digite o filme que deseja buscar"></TextInput>
        <TouchableOpacity onPress={()=>navigation.navigate('Pesquisa', {Pesquisa})} style={{marginLeft:-40}}>
    
          <AntDesign name="search1" size={24} color="black" />
          </TouchableOpacity> 
        </View>

    )
}
