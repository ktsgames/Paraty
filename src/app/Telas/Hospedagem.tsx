import React from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet
} from 'react-native';

import estilo from './estilo/estiloInicio';

import Hospedagem1 from '../../../assets/hospedagens/hospedagem01.png';
import Hospedagem2 from '../../../assets/hospedagens/hospedagem02.png';
import Hospedagem3 from '../../../assets/hospedagens/hospedagem03.png';


export default function Hospedagem() {
    return (
        <View style={estilo.containerElements2}>

            {/* Cabeçalho */}
            <Text style={estilo.titulo}>
                Pousadas e Hotéis em Paraty
            </Text>

            <Text style={estilo.descricao}>
                Paraty conta com excelentes hotéis e pousadas cujos preços
                podem variar de R$ 200,00 a R$ 1.500,00. Veja algumas pousadas abaixo.
            </Text>


            {/* Hospedagem 1 */}
            <View style={estilo.blocoImg}>
                <Image
                    source={Hospedagem1}
                    style={estilo.imgBloco}
                />

                <Text style={estilo.tituloBloco}>
                    Pousada Missanga
                </Text>

                <Text style={estilo.descricaoPreco}>
                    Valor médio: R$ 350,00
                </Text>

                <Text style={estilo.descricaoBloco1}>
                    Localização: Próx. à Av. Roberto Silveira
                </Text>
            </View>


            {/* Hospedagem 2 */}
            <View style={estilo.blocoImg}>
                <Image
                    source={Hospedagem2}
                    style={estilo.imgBloco}
                />

                <Text style={estilo.tituloBloco}>
                    Pousada Morro do Forte
                </Text>

                <Text style={estilo.descricaoPreco}>
                    Valor médio: R$ 450,00
                </Text>

                <Text style={estilo.descricaoBloco1}>
                    Localização: Próximo à Praia - Pontal
                </Text>
            </View>


            {/* Hospedagem 3 */}
            <View style={estilo.blocoImg}>
                <Image
                    source={Hospedagem3}
                    style={estilo.imgBloco}
                />

                <Text style={estilo.tituloBloco}>
                    Pousada Porto Imperial
                </Text>

                <Text style={estilo.descricaoPreco}>
                    Valor médio: R$ 550,00
                </Text>

                <Text style={estilo.descricaoBloco1}>
                    Localização: Centro Histórico
                </Text>
            </View>

        </View>
    );
}