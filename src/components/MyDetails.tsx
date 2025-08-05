import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { Col, Container, Row } from "react-bootstrap"
import { Dettaglio } from "../types/details"

const MyDetails =()=>{
const [newsSingola,setNewsSingola]=useState<Dettaglio>()
const {id}= useParams()
console.log(id)
useEffect(()=>{
    getNewsDetails()
// eslint-disable-next-line react-hooks/exhaustive-deps
},[])
    const getNewsDetails =()=>{
        fetch(`https://api.spaceflightnewsapi.net/v4/articles/${id}`)
        .then((res)=>{
            if(res.ok){
                return res.json()
            }else{
                throw new Error
            }

        })
        .then((dettagli)=>{
            setNewsSingola(dettagli)
            console.log(dettagli)
        })
        .catch((err)=>{
            console.log('errore', err)
        })
    }
    return(
        <>
        <Container className="mt-5">
            <Row>
                <Col>
                    <h1>{newsSingola?.title}</h1>
                    <h5>{newsSingola?.summary}</h5>
                     <a href={newsSingola?.url}><p>Articolo Completo</p></a>
                    <img src={newsSingola?.image_url} alt="" className=" w-100"/>
                    <p className=" text-end"><small >{newsSingola?.published_at}</small></p>
                    <p className=" text-end"><small >{newsSingola?.authors[0].name}</small></p>
                    {/* <Card style={{ width: '18rem' }}>
                       <Card.Img variant="top" src={newsSingola?.image_url} />
                       <Card.Body>
                         <Card.Title>{newsSingola?.title}</Card.Title>
                         <Card.Text>
                          {newsSingola?.summary}
                         </Card.Text>
                      </Card.Body>
                    </Card> */}
                </Col>
            </Row>
        </Container>
        </>
    )
}
export default MyDetails