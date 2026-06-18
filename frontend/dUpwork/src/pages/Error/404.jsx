import { Link, useNavigate } from 'react-router-dom';
import './404.css';

const Not_found = () => {
    let navigate = useNavigate();
    return (
        <>
            <section class="page_404 mt-34">
                <div class="container">
                    <div class="row">
                        <div class="col-sm-12 ">
                            <div class="col-sm-10 col-sm-offset-1  text-center">
                                <div class="four_zero_four_bg">



                                </div>

                                <div class="contant_box_404 text-black">
                                    <h3 class="h2  text-7xl">
                                        Look like you're lost
                                    </h3>

                                    <p className='text-base'>the page you are looking for not avaible!</p>

                                    <Link to="/" class="link_404">Go to Home</Link>
                                    <button type="button" className='px-9 py-3 ml-4 bg-cyan-600 text-white rounded' onClick={() => {
                                        navigate(-1)
                                    }}>
                                        Back
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Not_found
