import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "../Paginas/Home/index.js";
import Detalhes from "../Paginas/Detalhes/index.js";
import Pesquisa from "../componentes/pesquisa/index.js";
import PesquisaFilmes from "../Paginas/pesquisa/index.js";

export default function Rotas(){

    const stack = createNativeStackNavigator();
    return(
        <NavigationContainer>

            <stack.Navigator screenOptions={{headerShown:false}}>
                
                <stack.Screen name="Home" component={Home} />
                <stack.Screen name="Detalhes" component={Detalhes}/>
                <stack.Screen name="Pesquisa" component={PesquisaFilmes} options={{headerShown:true}}/>
            
            </stack.Navigator>

        </NavigationContainer>
    )
}
