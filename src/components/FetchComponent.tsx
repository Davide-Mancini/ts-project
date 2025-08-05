import { useEffect, useState } from "react"
import { Col, Container,Row,Card} from "react-bootstrap"
import { Result } from "../types/news"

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
                <Col>
                    <h1>NOTIZIE DALLO SPAZIO!</h1>
                </Col>
            </Row>
            <Row>
                {news.map((n)=>{
                    return(
                        <Col key={n.id}>
                         <Card onClick={()=>{
                            navigate(`/dettaglio/${n.id}`)
                         }}>
                           <Card.Img variant="top" src={n.image_url} />
                           <Card.Body>
                             <Card.Title>{n.title}</Card.Title>
                                 <Card.Text>
                               {n.summary}
                                 </Card.Text>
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