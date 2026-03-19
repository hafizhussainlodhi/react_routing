import React from 'react'
import { useParams } from 'react-router-dom'

function Job() {
    const { id } = useParams()
    return (
        <div><h1>JOB : {id} </h1></div>

    )
}

export default Job

