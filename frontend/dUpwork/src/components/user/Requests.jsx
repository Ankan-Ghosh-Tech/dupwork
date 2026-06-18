import Contact_dashboard_card from './Contact_dashboard_card';

const Requests = () => {
    const contactForm_data = JSON.parse(
        localStorage.getItem(
            "contact_us_fromSubmitted"
        ) || "null"
    );
    return (
        <>
            <Contact_dashboard_card data={contactForm_data} />
        </>
    );
};

export default Requests;
