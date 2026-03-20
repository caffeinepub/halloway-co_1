import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

actor {
  type Inquiry = {
    name : Text;
    email : Text;
    whatsapp : Text;
    message : Text;
  };

  let inquiries = Map.empty<Principal, Inquiry>();

  // Submit a new inquiry
  public shared ({ caller }) func submitInquiry(name : Text, email : Text, whatsapp : Text, message : Text) : async () {
    let inquiry : Inquiry = {
      name;
      email;
      whatsapp;
      message;
    };
    if (inquiries.containsKey(caller)) {
      Runtime.trap("You have already submitted an inquiry");
    };
    inquiries.add(caller, inquiry);
  };

  // Get all inquiries
  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    let list = List.empty<Inquiry>();
    for ((_, inquiry) in inquiries.entries()) {
      list.add(inquiry);
    };
    list.toArray();
  };
};
