import React from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet
} from 'react-native';

import estilo from './estilo/estiloInicio';

import Restaurante01 from '../../../assets/restaurantes/restaurante01.png';
import Restaurante02 from '../../../assets/restaurantes/restaurante02.png';
import Restaurante03 from '../../../assets/restaurantes/restaurante03.png';


export default function Res() {
    return (
        <View style={estilo.containerElements}>

            {/* Cabeçalho */}
            <Text style={estilo.titulo}>
                Bares e Restaurantes
            </Text>

            <Text style={estilo.descricao}>
                O prazer da boa comida você encontra em Paraty.
                Com inúmeras opções de restaurantes, a cidade oferece
                o melhor da culinária internacional, juntamente à
                saborosa cozinha caiçara. Confira alguns bares e
                restaurantes famosos.
            </Text>


            {/* Bloco de imagem 1 */}
            <View style={estilo.blocoImg}>
                <Image
                    source={Restaurante01}
                    style={estilo.imgBloco}
                />

                <Text style={estilo.tituloBloco}>
                    Armazén Mar
                </Text>

                <Text style={estilo.descricaoBloco}>
                    Localização: Rod Rio-Santos
                </Text>
            </View>


            {/* Bloco de imagem 2 */}
            <View style={estilo.blocoImg}>
                <Image
                    source={Restaurante02}
                    style={estilo.imgBloco}
                />

                <Text style={estilo.tituloBloco}>
                    Bendita's Restaurante
                </Text>

                <Text style={estilo.descricaoBloco}>
                    Localização: Centro Histórico
                </Text>
            </View>


            {/* Bloco de imagem 3 */}
            <View style={estilo.blocoImg}>
                <Image
                    source={Restaurante03}
                    style={estilo.imgBloco}
                />

                <Text style={estilo.tituloBloco}>
                    SEREIA DO MAR PIZZA-BAR
                </Text>

                <Text style={estilo.descricaoBloco}>
                    Localização: Praia do Jabaquara
                </Text>
            </View>

        </View>
    );
}