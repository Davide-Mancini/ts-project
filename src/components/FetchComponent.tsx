import { useEffect, useState } from "react"
import { Col, Container,Row,Card, Button} from "react-bootstrap"
import { Result } from "../types/news"
import '../style.css'
import { useNavigate } from "react-router-dom"

const FetchComponent = ()=>{
const[news, setNews]= useState<Result[]>([])
const navigate = useNavigate()

useEffect(()=>{
    getNews()
},[])

    const getNews=()=>{
        fetch('https://api.spaceflightnewsapi.net/v4/articles')
        .then((res)=>{
            if(res.ok){
                return res.json()
            }else{
                throw new Error
            }
        })
        .then((arrayNews)=>{
            console.log(arrayNews)
            setNews(arrayNews.results)

        })
        .catch((err)=>{
            console.log('errore', err)
        })
    }
    return(
        <>
        <Container>
            <Row>
                <Col className="text-center mt-5">
                    <h1 className="text-info">NOTIZIE DALLO SPAZIO!</h1>
                </Col>
            </Row>
            <Row>
                {news.map((n)=>{
                    return(
                        <Col key={n.id} xs={12} md={4} lg={3} className=" g-4">
                         <Card onClick={()=>{
                            navigate(`/dettaglio/${n.id}`)
                         }} className="carta h-100 my-4 ">
                           <Card.Img variant="top" src={n.image_url} />
                           <Card.Body className=" d-flex flex-column">
                             <Card.Title>{n.title}</Card.Title>
                                 <Card.Text className=" flex-grow-1">
                               {n.summary}
                                 </Card.Text>
                                 <Button onClick={()=>{
                                    navigate('/dettaglio/:id')
                                 }}>DETTAGLI</Button>
                             </Card.Body>
                         </Card>
                        </Col>
                    )
                })}
            </Row>
        </Container>
        </>
    )
}
export default FetchComponent