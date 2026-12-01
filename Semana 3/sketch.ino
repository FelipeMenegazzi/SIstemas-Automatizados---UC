const byte BTN=2, LED=8;
const char* classificar(float p){
  if(p!=constrain(p,0.0f,100.0f)) return "FALHA";
  if(max(p,85.0f)==p) return "PERIGO";
  if(max(p,70.0f)==p) return "ATENCAO";
  return "NORMAL";
}
void setup(){pinMode(BTN,INPUT_PULLUP);pinMode(LED,OUTPUT);Serial.begin(9600);Serial.println("amostra,botao,bruto,pct,temp_c,estado");}
unsigned long amostra=0;
void loop(){
 bool b=digitalRead(BTN)==LOW;digitalWrite(LED,b?HIGH:LOW);
 int bruto=analogRead(A0);float pct=100.0f*bruto/1023.0f;
 Serial.print(++amostra);Serial.print(',');Serial.print(b);Serial.print(',');Serial.print(bruto);Serial.print(',');Serial.print(pct,2);Serial.print(',');Serial.print(pct,2);Serial.print(',');Serial.println(classificar(pct));delay(1000);
}
