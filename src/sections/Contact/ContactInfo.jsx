import contact from "../../data/contact";

const ContactInfo = () => {
  return (
    <div className="rounded-[34px] border border-white/10 bg-[#0E1628] p-8 font-mono backdrop-blur-3xl">

      <p className="text-green-400">
        deepali@portfolio:~$
      </p>

      <br />

      <p className="text-slate-300">
        &gt; status
      </p>

      <p className="text-violet-400">
        Available for Internships
      </p>

      <br />

      <p className="text-slate-300">
        &gt; location
      </p>

      <p className="text-white">
        {contact.location}
      </p>

      <br />

      <p className="text-slate-300">
        &gt; email
      </p>

      <p className="text-white">
        {contact.email}
      </p>

      <br />

      <p className="text-slate-300">
        &gt; phone
      </p>

      <p className="text-white">
        {contact.phone}
      </p>

    </div>
  );
};

export default ContactInfo;