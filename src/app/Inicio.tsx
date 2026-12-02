import React from 'react';
import {
    View,
    Text,
    Button,
    Image
} from 'react-native';

import { router } from 'expo-router';

import estilo from './Telas/estilo/estiloInicio';
import Imagem01 from './Telas/mg.png';


export default function Inicio() {

    // Navegação para restaurantes
    function Res() {
        router.navigate('/Telas/Res');
    }

    // Navegação para passeios
    function Passeios() {
        router.navigate('/Telas/Passeios');
    }

    // Navegação para hospedagem
    function Hospedagem() {
        router.navigate('/Telas/Hospedagem');
    }


    return (
        <View style={estilo.container}>

            <View style={estilo.box}>

                {/* Cabeçalho */}
                <Text style={estilo.textoparati}>
                    Paraty
                </Text>

                <Text style={estilo.texto}>
                    Saiba o que visitar em Paraty.
                </Text>


                {/* Imagem principal */}
                <Image
                    style={estilo.img}
                    source={Imagem01}
                />


                {/* Botões de navegação */}
                <Button
                    color="#556B2F"
                    title="Ver Restaurantes"
                    onPress={Res}
                />

                <Button
                    color="#556B2F"
                    title="Ver Passeios"
                    onPress={Passeios}
                />

                <Button
                    color="#556B2F"
                    title="Ver Hospedagem"
                    onPress={Hospedagem}
                />

            </View>

        </View>
    );
}