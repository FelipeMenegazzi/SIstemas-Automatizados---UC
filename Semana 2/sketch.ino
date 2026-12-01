// Exemplo didático assistido por IA. Validar no Wokwi.
#include <DHT.h>
const byte BOTAO=2, LED=8, SENSOR=4;
DHT dht(SENSOR,DHT22);
unsigned long anterior=0;
void setup(){
  pinMode(BOTAO,INPUT_PULLUP); pinMode(LED,OUTPUT);
  Serial.begin(9600); dht.begin();
}
void loop(){
  bool pressionado=digitalRead(BOTAO)==LOW;
  digitalWrite(LED,pressionado?HIGH:LOW);
  if(millis()-anterior<2000) return;
  anterior=millis();
  int bruto=analogRead(A0); float t=dht.readTemperature();
  const char* estado=isnan(t)?"FALHA":(t>=40||bruto>=750)?"ALARME":(t>=30||bruto>=400)?"ATENCAO":"NORMAL";
  Serial.print(bruto); Serial.print(','); Serial.print(t); Serial.print(','); Serial.print(pressionado); Serial.print(','); Serial.println(estado);
}
