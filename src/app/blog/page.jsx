import CardPost from "@/components/cardPost";
import "./blog.css"
export default function CardPostBlog(){

       const listaPost = [
    {
        id: 1,
        titulo: "EUA se despedem de Dolly Parton, lenda da música country",
        descricao: "Aos 80 anos, falece uma das maiores vozes da história da música mundial, gerando homenagens globais.",
        imagem: "dolly_parton.png",
        categoria: "Mundo",
        dataPublicacao: "26-08-2026"
    },
    {
        id: 2,
        titulo: "Meta faz acordo bilionário nos EUA para limitar redes sociais",
        descricao: "Empresa aceita termos rígidos para restringir o uso de suas plataformas por adolescentes e evitar processos.",
        imagem: "meta_acordo.png",
        categoria: "Tecnologia",
        dataPublicacao: "23-08-2026"
    },
    {
        id: 3,
        titulo: "PF investiga atuação de Lulinha e mira sociedade oculta",
        descricao: "Ministro André Mendonça autoriza abertura de inquérito sobre movimentações na Dataprev e sítio de Atibaia.",
        imagem: "investigacao_pf.png",
        categoria: "Política",
        dataPublicacao: "21-08-2026"
    },
    {
        id: 4,
        titulo: "Samsung é condenada a pagar R$ 59,8 milhões à Swatch",
        descricao: "Decisão judicial pune a gigante coreana por disponibilizar aplicativos que copiavam designs de relógios famosos.",
        imagem: "samsung_swatch.png",
        categoria: "Economia",
        dataPublicacao: "15-08-2026"
    },
    {
        id: 5,
        titulo: "Avalanche e enchentes deixam quase 100 mortos na Ásia",
        descricao: "Tragédia climática atinge a fronteira do Nepal com o Tibete; Lula manifesta solidariedade às vítimas.",
        imagem: "enchentes_nepal.png",
        categoria: "Mundo",
        dataPublicacao: "13-08-2026"
    },
    {
        id: 6,
        titulo: "TRE-SP derruba condenação e Pablo Marçal recupera elegibilidade",
        descricao: "Tribunal Regional Eleitoral anula uma das decisões anteriores que barrava o político nas eleições.",
        imagem: "tre_marcal.png",
        categoria: "Política",
        dataPublicacao: "19-08-2026"
    },
    {
        id: 7,
        titulo: "EUA confirmam duas primeiras mortes por sarampo no ano",
        descricao: "Autoridades de saúde fazem alerta global após óbitos de pacientes que não haviam tomado a vacina tríplice viral.",
        imagem: "alerta_sarampo.png",
        categoria: "Saúde",
        dataPublicacao: "11-08-2026"
    },
    {
        id: 8,
        titulo: "SpaceX anuncia construção de nova base para o foguete Starship",
        descricao: "Empresa de Elon Musk expande operações e construirá complexo de lançamentos no estado da Louisiana.",
        imagem: "spacex_louisiana.png",
        categoria: "Ciência",
        dataPublicacao: "08-08-2026"
    },
    {
        id: 9,
        titulo: "OMS declara fim oficial do surto de ebola em Uganda",
        descricao: "Organização celebra contenção da doença no país, mas alerta para o aumento simultâneo de casos no Congo.",
        imagem: "ebola_oms.png",
        categoria: "Saúde",
        dataPublicacao: "04-08-2026"
    },
    {
        id: 10,
        titulo: "Governo estipula meta para o salário mínimo de R$ 1.741",
        descricao: "Novas projeções econômicas e recálculos fiscais do governo estimam o novo piso nacional para o ano de 2027.",
        imagem: "salario_minimo.png",
        categoria: "Economia",
        dataPublicacao: "01-08-2026"
    }
];

        return(
            <>
                <div className="titulo">
                <h1>Página de Notícias</h1>
                </div>

                {/* aqui é onde estão os cards de produtos */}
                <div className="card-container">
                {listaPost.map(post => {
                    return <CardPost
                            key={post.id}
                            titulo={post.titulo}
                            descricao={post.descricao}
                            imagem={post.imagem}
                            categoria={post.categoria}
                            dataPublicacao={post.dataPublicacao}

                        />
                })}
                </div>
            </>
        )
    }