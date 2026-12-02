import React from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet
} from 'react-native';

import estilo from './estilo/estiloInicio';

import Passeio01 from '../../../assets/passeios/passeio01.png';
import Passeio02 from '../../../assets/passeios/passeio02.png';
import Passeio03 from '../../../assets/passeios/passeio03.png';


export default function Passeios() {
    return (
        <View style={estilo.containerElements1}>

            {/* Cabeçalho */}
            <Text style={estilo.titulo}>
                Passeios em Paraty
            </Text>

            <Text style={estilo.descricao}>
                O município de Paraty está quase inteiro em área de parques
                e de preservação ambiental. Muitas são as opções de passeios
                para quem curte a natureza: passeios de jeep, de bike,
                caminhadas por trilhas entre outros. Veja dois exemplos:
            </Text>


            {/* Passeio 1 */}
            <View style={estilo.blocoImg}>
                <Text style={estilo.tituloBloco1}>
                    Tirolesa
                </Text>

                <Image
                    source={Passeio01}
                    style={estilo.imgBloco}
                />
            </View>


            {/* Passeio 2 */}
            <View style={estilo.blocoImg}>
                <Text style={estilo.tituloBloco1}>
                    Rafting
                </Text>

                <Image
                    source={Passeio02}
                    style={estilo.imgBloco}
                />
            </View>


            {/* Passeio 3 */}
            <View style={estilo.blocoImg}>
                <Text style={estilo.tituloBloco1}>
                    Canoagem no mangue
                </Text>

                <Image
                    source={Passeio03}
                    style={estilo.imgBloco}
                />
            </View>

        </View>
    );
}