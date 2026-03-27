import Time "mo:core/Time";
import Array "mo:core/Array";

actor {
  type Inquiry = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    timestamp : Time.Time;
  };

  var inquiries : [Inquiry] = [];

  public shared ({ caller }) func submitInquiry(name : Text, email : Text, phone : Text, message : Text) : async () {
    let newInquiry : Inquiry = {
      name;
      email;
      phone;
      message;
      timestamp = Time.now();
    };
    inquiries := inquiries.concat([newInquiry]);
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries;
  };

  public query ({ caller }) func getContactNumber() : async Text {
    "9081025155";
  };
};
