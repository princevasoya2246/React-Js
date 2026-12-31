import React from "react";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

function Table() {
    const api = "https://dummyjson.com/users";
    const [data, setData] = useState([])
    

    const FetchData = async () => {
        let resp = await axios.get(api)
        setData(resp?.data?.users)
    }

    useEffect(() => {
        FetchData()
    }, [])

    return (
        <>
            <table className="table table-striped table-hover theader-dark theme-success">
                <thead>
                    <tr>
                        <th>id</th>
                        <th>firstName</th>
                        <th>lastName</th>
                        <th>age</th>
                        <th>gender</th>
                        <th>email</th>
                        <th>phone</th>

                    </tr>
                </thead>
                <tbody>{



                    data.map((d, index) => {
                        return (
                            <tr key={d.id}>
                                <td>{d.id}</td>
                                <td>{d.firstName}</td>
                                <td>{d.lastName}</td>
                                <td>{d.age}</td>
                                <td>{d.gender}</td>
                                <td>{d.email}</td>
                                <td>{d.phone}</td>
                            </tr>
                        )
                    })

                }
                </tbody>
            </table>
        </>
    );
}

export default Table;