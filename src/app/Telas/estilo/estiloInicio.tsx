import { StyleSheet } from 'react-native';

const estilo = StyleSheet.create({

    // Imagem principal
    img: {
        width: 180,
        height: 140,
    },

    // Container principal
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#D3D3D3',
    },

    // Box principal
    box: {
        borderRadius: 5,
        borderWidth: 2,
        backgroundColor: 'white',
        gap: 10,
        padding: 10,
    },

    // Textos
    textoparati: {
        textAlign: 'center',
        fontSize: 22,
    },

    texto: {
        textAlign: 'center',
        color: 'black',
    },

    // Containers das telas
    containerElements: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#ee9852',
        padding: 10,
        gap: 5,
    },

    containerElements1: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#d2d884',
        padding: 10,
        gap: 5,
    },

    containerElements2: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#7b4e91',
        padding: 10,
        gap: 5,
    },

    // Títulos
    titulo: {
        fontWeight: 'bold',
        fontSize: 20,
    },

    tituloBloco: {
        fontSize: 18,
    },

    tituloBloco1: {
        fontSize: 18,
        textAlign: 'center',
        fontWeight: 'bold',
    },

    // Blocos de conteúdo
    blocoImg: {
        borderRadius: 5,
        borderWidth: 2,
        backgroundColor: 'white',
        gap: 8,
        padding: 8,
    },

    // Imagens dos blocos
    imgBloco: {
        width: 270,
        height: 90,
    },

    // Descrições
    descricao: {
        paddingBottom: 7,
        textAlign: 'center',
    },

    descricaoBloco: {
        fontFamily: 'monospace',
    },

    descricaoBloco1: {
        fontSize: 12,
    },

    descricaoPreco: {
        fontSize: 12,
    },

});

export default estilo;