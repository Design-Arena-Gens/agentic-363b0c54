export default function Home() {
  return (
    <div style={{
      maxWidth: '900px',
      margin: '0 auto',
      padding: '20px',
      backgroundColor: '#f5f5f5',
      minHeight: '100vh'
    }}>
      <header style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '40px 30px',
        borderRadius: '12px',
        marginBottom: '30px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
      }}>
        <h1 style={{ margin: 0, fontSize: '2.5em', fontWeight: 'bold' }}>
          Rich Dad Poor Dad
        </h1>
        <p style={{ margin: '10px 0 0', fontSize: '1.2em', opacity: 0.9 }}>
          रॉबर्ट कियोसाकी | हिंदी सारांश
        </p>
      </header>

      <main style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        lineHeight: '1.8'
      }}>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '3px solid #667eea', paddingBottom: '10px' }}>
            📖 पुस्तक के बारे में
          </h2>
          <p style={{ fontSize: '1.1em', color: '#333' }}>
            "Rich Dad Poor Dad" रॉबर्ट कियोसाकी द्वारा लिखी गई वित्तीय शिक्षा की सबसे प्रसिद्ध पुस्तकों में से एक है।
            यह पुस्तक दो पिताओं - उनके असली पिता (गरीब पिता) और उनके दोस्त के पिता (अमीर पिता) - की वित्तीय सोच और
            शिक्षाओं के बीच के अंतर को दर्शाती है।
          </p>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '3px solid #667eea', paddingBottom: '10px' }}>
            👨‍👦 दो पिताओं की कहानी
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px',
            marginTop: '20px'
          }}>
            <div style={{
              backgroundColor: '#ffe0e0',
              padding: '20px',
              borderRadius: '8px',
              border: '2px solid #ff6b6b'
            }}>
              <h3 style={{ color: '#c92a2a', marginTop: 0 }}>😔 गरीब पिता</h3>
              <ul style={{ color: '#333' }}>
                <li>उच्च शिक्षित, सरकारी नौकरी</li>
                <li>"स्कूल जाओ, अच्छी नौकरी पाओ"</li>
                <li>वेतन के लिए काम करना</li>
                <li>नौकरी की सुरक्षा पर जोर</li>
                <li>पैसों के लिए कड़ी मेहनत</li>
              </ul>
            </div>

            <div style={{
              backgroundColor: '#d3f9d8',
              padding: '20px',
              borderRadius: '8px',
              border: '2px solid #51cf66'
            }}>
              <h3 style={{ color: '#2b8a3e', marginTop: 0 }}>😊 अमीर पिता</h3>
              <ul style={{ color: '#333' }}>
                <li>कम पढ़े-लिखे, सफल व्यवसायी</li>
                <li>"व्यवसाय बनाओ, निवेश करो"</li>
                <li>पैसा आपके लिए काम करे</li>
                <li>वित्तीय स्वतंत्रता पर जोर</li>
                <li>स्मार्ट तरीके से काम करो</li>
              </ul>
            </div>
          </div>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '3px solid #667eea', paddingBottom: '10px' }}>
            💎 मुख्य शिक्षाएं
          </h2>

          <div style={{ marginTop: '20px' }}>
            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '25px',
              borderRadius: '8px',
              marginBottom: '20px',
              borderLeft: '5px solid #667eea'
            }}>
              <h3 style={{ color: '#667eea', marginTop: 0 }}>1. अमीर लोग पैसों के लिए काम नहीं करते</h3>
              <p style={{ color: '#555', marginBottom: 0 }}>
                अमीर लोग पैसों को अपने लिए काम करवाते हैं। वे संपत्तियां (Assets) खरीदते हैं जो निष्क्रिय आय (Passive Income)
                उत्पन्न करती हैं, जबकि गरीब और मध्यम वर्ग के लोग वेतन के लिए काम करते रहते हैं।
              </p>
            </div>

            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '25px',
              borderRadius: '8px',
              marginBottom: '20px',
              borderLeft: '5px solid #667eea'
            }}>
              <h3 style={{ color: '#667eea', marginTop: 0 }}>2. वित्तीय साक्षरता क्यों सिखाएं?</h3>
              <p style={{ color: '#555', marginBottom: 0 }}>
                स्कूल में पैसों के बारे में नहीं सिखाया जाता। वित्तीय शिक्षा सबसे महत्वपूर्ण है। आपको Assets और Liabilities
                के बीच का अंतर समझना चाहिए। संपत्ति (Asset) आपकी जेब में पैसा डालती है, जबकि दायित्व (Liability) आपकी जेब से
                पैसा निकालती है।
              </p>
            </div>

            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '25px',
              borderRadius: '8px',
              marginBottom: '20px',
              borderLeft: '5px solid #667eea'
            }}>
              <h3 style={{ color: '#667eea', marginTop: 0 }}>3. अपने व्यवसाय का ध्यान रखें</h3>
              <p style={{ color: '#555', marginBottom: 0 }}>
                नौकरी करते समय भी अपना खुद का व्यवसाय बनाएं। अपनी संपत्तियों का पोर्टफोलियो बनाएं - रियल एस्टेट, स्टॉक्स,
                बॉन्ड्स, बिजनेस आदि में निवेश करें।
              </p>
            </div>

            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '25px',
              borderRadius: '8px',
              marginBottom: '20px',
              borderLeft: '5px solid #667eea'
            }}>
              <h3 style={{ color: '#667eea', marginTop: 0 }}>4. कर और कॉर्पोरेशन की शक्ति</h3>
              <p style={{ color: '#555', marginBottom: 0 }}>
                अमीर लोग कानूनी रूप से कम टैक्स देते हैं क्योंकि वे कॉर्पोरेशन बनाते हैं। व्यवसाय के मालिक कमाते हैं,
                खर्च करते हैं और फिर टैक्स देते हैं। कर्मचारी कमाते हैं, टैक्स देते हैं और फिर खर्च करते हैं।
              </p>
            </div>

            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '25px',
              borderRadius: '8px',
              marginBottom: '20px',
              borderLeft: '5px solid #667eea'
            }}>
              <h3 style={{ color: '#667eea', marginTop: 0 }}>5. अमीर लोग पैसा बनाते हैं</h3>
              <p style={{ color: '#555', marginBottom: 0 }}>
                वित्तीय बुद्धिमत्ता विकसित करें। अवसरों को पहचानें जो दूसरे नहीं देख पाते। रचनात्मक और साहसी बनें।
                डर और संदेह को हावी न होने दें।
              </p>
            </div>

            <div style={{
              backgroundColor: '#f8f9fa',
              padding: '25px',
              borderRadius: '8px',
              marginBottom: '20px',
              borderLeft: '5px solid #667eea'
            }}>
              <h3 style={{ color: '#667eea', marginTop: 0 }}>6. पैसों के लिए नहीं, सीखने के लिए काम करें</h3>
              <p style={{ color: '#555', marginBottom: 0 }}>
                युवा अवस्था में विभिन्न कौशल सीखें। बिक्री, मार्केटिंग, संचार और नेतृत्व के कौशल विकसित करें।
                विशेषज्ञता के साथ-साथ सामान्य ज्ञान भी महत्वपूर्ण है।
              </p>
            </div>
          </div>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '3px solid #667eea', paddingBottom: '10px' }}>
            💰 संपत्ति बनाम दायित्व
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px',
            marginTop: '20px'
          }}>
            <div style={{
              backgroundColor: '#e7f5ff',
              padding: '20px',
              borderRadius: '8px',
              border: '2px solid #339af0'
            }}>
              <h3 style={{ color: '#1864ab', marginTop: 0 }}>✅ संपत्तियां (Assets)</h3>
              <ul style={{ color: '#333' }}>
                <li>किराये की संपत्ति</li>
                <li>स्टॉक्स और बॉन्ड्स</li>
                <li>म्यूचुअल फंड्स</li>
                <li>व्यवसाय जो आपकी उपस्थिति के बिना चलता हो</li>
                <li>बौद्धिक संपत्ति (किताबें, संगीत, पेटेंट)</li>
                <li>कोई भी चीज़ जो आय उत्पन्न करे</li>
              </ul>
            </div>

            <div style={{
              backgroundColor: '#fff3bf',
              padding: '20px',
              borderRadius: '8px',
              border: '2px solid #fab005'
            }}>
              <h3 style={{ color: '#e67700', marginTop: 0 }}>❌ दायित्व (Liabilities)</h3>
              <ul style={{ color: '#333' }}>
                <li>घर का लोन (जिसमें आप रहते हैं)</li>
                <li>कार लोन</li>
                <li>क्रेडिट कार्ड का कर्ज</li>
                <li>व्यक्तिगत ऋण</li>
                <li>महंगे शौक और खर्चे</li>
                <li>कोई भी चीज़ जो खर्च बढ़ाए</li>
              </ul>
            </div>
          </div>

          <div style={{
            backgroundColor: '#fff4e6',
            padding: '20px',
            borderRadius: '8px',
            marginTop: '20px',
            border: '2px solid #fd7e14'
          }}>
            <p style={{ margin: 0, fontWeight: 'bold', color: '#d9480f' }}>
              ⚠️ महत्वपूर्ण: अपना घर संपत्ति नहीं है! यह एक दायित्व है क्योंकि यह आपकी जेब से पैसा निकालता है
              (EMI, रखरखाव, टैक्स)। केवल किराये की संपत्ति ही वास्तविक संपत्ति है।
            </p>
          </div>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '3px solid #667eea', paddingBottom: '10px' }}>
            🎯 कैशफ्लो क्वाड्रेंट
          </h2>

          <p style={{ fontSize: '1.05em', color: '#555' }}>
            कियोसाकी बताते हैं कि चार प्रकार के लोग होते हैं जो पैसा कमाते हैं:
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px',
            marginTop: '20px'
          }}>
            <div style={{
              backgroundColor: '#f1f3f5',
              padding: '20px',
              borderRadius: '8px',
              border: '2px solid #adb5bd'
            }}>
              <h3 style={{ color: '#495057', marginTop: 0 }}>E - Employee (कर्मचारी)</h3>
              <p style={{ color: '#555', marginBottom: 0 }}>
                वेतन के लिए काम करते हैं। सुरक्षा चाहते हैं। "एक सुरक्षित नौकरी" की तलाश में रहते हैं।
              </p>
            </div>

            <div style={{
              backgroundColor: '#f1f3f5',
              padding: '20px',
              borderRadius: '8px',
              border: '2px solid #adb5bd'
            }}>
              <h3 style={{ color: '#495057', marginTop: 0 }}>S - Self-employed (स्व-रोजगार)</h3>
              <p style={{ color: '#555', marginBottom: 0 }}>
                खुद के लिए काम करते हैं। डॉक्टर, वकील, छोटे व्यापारी। "अगर मैं नहीं करूंगा तो सही नहीं होगा।"
              </p>
            </div>

            <div style={{
              backgroundColor: '#d3f9d8',
              padding: '20px',
              borderRadius: '8px',
              border: '3px solid #51cf66'
            }}>
              <h3 style={{ color: '#2b8a3e', marginTop: 0 }}>B - Business Owner (व्यवसाय मालिक)</h3>
              <p style={{ color: '#555', marginBottom: 0 }}>
                सिस्टम और लोगों का मालिक। व्यवसाय उनकी अनुपस्थिति में भी चलता है। "मेरे पास काम करने के लिए लोग हैं।"
              </p>
            </div>

            <div style={{
              backgroundColor: '#d3f9d8',
              padding: '20px',
              borderRadius: '8px',
              border: '3px solid #51cf66'
            }}>
              <h3 style={{ color: '#2b8a3e', marginTop: 0 }}>I - Investor (निवेशक)</h3>
              <p style={{ color: '#555', marginBottom: 0 }}>
                पैसा उनके लिए काम करता है। निष्क्रिय आय। "मेरा पैसा मेरे लिए काम करता है।"
              </p>
            </div>
          </div>

          <div style={{
            backgroundColor: '#e7f5ff',
            padding: '20px',
            borderRadius: '8px',
            marginTop: '20px',
            border: '2px solid #339af0'
          }}>
            <p style={{ margin: 0, fontWeight: 'bold', color: '#1864ab' }}>
              💡 लक्ष्य: E और S से B और I की ओर बढ़ना। वित्तीय स्वतंत्रता B और I क्वाड्रेंट में है।
            </p>
          </div>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '3px solid #667eea', paddingBottom: '10px' }}>
            🚀 सफलता के लिए कदम
          </h2>

          <ol style={{ fontSize: '1.05em', color: '#333', lineHeight: '2' }}>
            <li><strong>वित्तीय शिक्षा प्राप्त करें:</strong> किताबें पढ़ें, सेमिनार में जाएं, सीखते रहें</li>
            <li><strong>छोटे से शुरू करें:</strong> छोटे निवेश से शुरुआत करें और अनुभव हासिल करें</li>
            <li><strong>संपत्तियां खरीदें:</strong> हर महीने कम से कम एक संपत्ति खरीदने का लक्ष्य रखें</li>
            <li><strong>दायित्व कम करें:</strong> कर्ज़ से बचें और अनावश्यक खर्चे घटाएं</li>
            <li><strong>रिस्क लें:</strong> डर को हावी न होने दें, गणना की गई जोखिम लें</li>
            <li><strong>नेटवर्क बनाएं:</strong> सफल और समान विचारधारा वाले लोगों से जुड़ें</li>
            <li><strong>असफलता से सीखें:</strong> गलतियां करें, उनसे सीखें और आगे बढ़ें</li>
            <li><strong>कौशल विकसित करें:</strong> बिक्री, मार्केटिंग, लेखा, निवेश सीखें</li>
          </ol>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '3px solid #667eea', paddingBottom: '10px' }}>
            ⚡ मुख्य बाधाएं
          </h2>

          <div style={{ marginTop: '20px' }}>
            <div style={{
              backgroundColor: '#ffe3e3',
              padding: '20px',
              borderRadius: '8px',
              marginBottom: '15px'
            }}>
              <h4 style={{ color: '#c92a2a', marginTop: 0 }}>1. डर (Fear)</h4>
              <p style={{ margin: 0, color: '#555' }}>पैसे खोने का डर सबसे बड़ी बाधा है</p>
            </div>

            <div style={{
              backgroundColor: '#ffe3e3',
              padding: '20px',
              borderRadius: '8px',
              marginBottom: '15px'
            }}>
              <h4 style={{ color: '#c92a2a', marginTop: 0 }}>2. निंदकवाद (Cynicism)</h4>
              <p style={{ margin: 0, color: '#555' }}>संदेह और नकारात्मक सोच</p>
            </div>

            <div style={{
              backgroundColor: '#ffe3e3',
              padding: '20px',
              borderRadius: '8px',
              marginBottom: '15px'
            }}>
              <h4 style={{ color: '#c92a2a', marginTop: 0 }}>3. आलस्य (Laziness)</h4>
              <p style={{ margin: 0, color: '#555' }}>"मैं बहुत व्यस्त हूं" - व्यस्तता अक्सर आलस्य की निशानी है</p>
            </div>

            <div style={{
              backgroundColor: '#ffe3e3',
              padding: '20px',
              borderRadius: '8px',
              marginBottom: '15px'
            }}>
              <h4 style={{ color: '#c92a2a', marginTop: 0 }}>4. बुरी आदतें (Bad Habits)</h4>
              <p style={{ margin: 0, color: '#555' }}>पहले खुद को भुगतान करने की आदत बनाएं</p>
            </div>

            <div style={{
              backgroundColor: '#ffe3e3',
              padding: '20px',
              borderRadius: '8px'
            }}>
              <h4 style={{ color: '#c92a2a', marginTop: 0 }}>5. अहंकार (Arrogance)</h4>
              <p style={{ margin: 0, color: '#555' }}>अज्ञानता + अहंकार = विनाश</p>
            </div>
          </div>
        </section>

        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#667eea', borderBottom: '3px solid #667eea', paddingBottom: '10px' }}>
            💭 प्रमुख उद्धरण
          </h2>

          <div style={{ marginTop: '20px' }}>
            <blockquote style={{
              backgroundColor: '#f8f9fa',
              borderLeft: '5px solid #667eea',
              padding: '20px',
              margin: '15px 0',
              fontStyle: 'italic',
              color: '#495057'
            }}>
              "अमीर लोग संपत्तियां प्राप्त करते हैं। गरीब और मध्यम वर्ग के लोग दायित्व प्राप्त करते हैं जिन्हें वे संपत्ति समझते हैं।"
            </blockquote>

            <blockquote style={{
              backgroundColor: '#f8f9fa',
              borderLeft: '5px solid #667eea',
              padding: '20px',
              margin: '15px 0',
              fontStyle: 'italic',
              color: '#495057'
            }}>
              "जोखिम हमेशा रहता है, इसलिए डर के बजाय इसे प्रबंधित करना सीखें।"
            </blockquote>

            <blockquote style={{
              backgroundColor: '#f8f9fa',
              borderLeft: '5px solid #667eea',
              padding: '20px',
              margin: '15px 0',
              fontStyle: 'italic',
              color: '#495057'
            }}>
              "मैं गरीब नहीं खरीद सकता' के बजाय 'मैं इसे कैसे खरीद सकता हूं?' पूछें।"
            </blockquote>

            <blockquote style={{
              backgroundColor: '#f8f9fa',
              borderLeft: '5px solid #667eea',
              padding: '20px',
              margin: '15px 0',
              fontStyle: 'italic',
              color: '#495057'
            }}>
              "नौकरी लंबी अवधि की समस्या का अल्पकालिक समाधान है।"
            </blockquote>

            <blockquote style={{
              backgroundColor: '#f8f9fa',
              borderLeft: '5px solid #667eea',
              padding: '20px',
              margin: '15px 0',
              fontStyle: 'italic',
              color: '#495057'
            }}>
              "आपकी सबसे बड़ी संपत्ति आपका दिमाग है। अगर इसे अच्छी तरह से प्रशिक्षित किया जाए, तो यह अपार संपत्ति पैदा कर सकता है।"
            </blockquote>
          </div>
        </section>

        <section style={{
          backgroundColor: '#e7f5ff',
          padding: '30px',
          borderRadius: '12px',
          border: '2px solid #339af0',
          marginBottom: '40px'
        }}>
          <h2 style={{ color: '#1864ab', marginTop: 0 }}>🎓 निष्कर्ष</h2>
          <p style={{ fontSize: '1.1em', color: '#333', lineHeight: '1.8', marginBottom: '15px' }}>
            "Rich Dad Poor Dad" केवल पैसे कमाने के बारे में नहीं है, बल्कि वित्तीय सोच बदलने के बारे में है।
            यह पुस्तक सिखाती है कि:
          </p>
          <ul style={{ fontSize: '1.05em', color: '#333', lineHeight: '1.8' }}>
            <li>वित्तीय शिक्षा स्कूली शिक्षा से ज्यादा महत्वपूर्ण है</li>
            <li>संपत्तियां बनाना, न कि सिर्फ वेतन के लिए काम करना</li>
            <li>पैसा आपके लिए काम करे, आप पैसे के लिए नहीं</li>
            <li>रिस्क लेने और असफलता से सीखने का साहस रखें</li>
            <li>वित्तीय स्वतंत्रता प्राप्त करना संभव है</li>
          </ul>
          <p style={{ fontSize: '1.1em', color: '#1864ab', fontWeight: 'bold', margin: '20px 0 0' }}>
            याद रखें: आपकी शिक्षा और निर्णय आपकी सबसे बड़ी संपत्ति हैं!
          </p>
        </section>

        <footer style={{
          textAlign: 'center',
          padding: '20px',
          color: '#868e96',
          borderTop: '2px solid #dee2e6',
          marginTop: '40px'
        }}>
          <p style={{ margin: '10px 0' }}>
            📚 लेखक: रॉबर्ट कियोसाकी
          </p>
          <p style={{ margin: '10px 0' }}>
            यह एक शैक्षिक सारांश है। पूर्ण अनुभव के लिए मूल पुस्तक अवश्य पढ़ें।
          </p>
        </footer>

      </main>
    </div>
  )
}
