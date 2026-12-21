function Footer(){
    return(
        <>
         <footer className="container " id="footer">
                <hr />
                <div className="d-flex justify-content-between">
                    <div>
                        <h1>prince</h1>
                    </div>
                    <div className="me-5">
                        <p><a href="#hhh" className="text-dark" style={{textDecoration:'none'}}>HOME</a></p>
                        <p><a href="#work" className="text-dark" style={{textDecoration:'none'}}>Work</a></p>
                        <p><a href="#contact" className="text-dark" style={{textDecoration:'none'}}>Contact</a></p>
                        <p><a href="#footer" className="text-dark" style={{textDecoration:'none'}}>Footer</a></p>

                    </div>
                </div>
        <hr />
                <p className="text-center"> Prince Vasoya All Rights Reserved © Copy right</p>

            </footer>
            </>
    )
}

export default Footer;